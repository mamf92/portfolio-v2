---
title: Is WebMCP the new SEO? Making a storefront ready for AI agents
date: 2026-12-22
summary: I spent a day with WebMCP, the proposed web standard that lets a page hand AI agents its own tools. Here is how it works, where it could fit in a plant store, and whether we need it at all.
tags: [WebMCP, AI agents, E-commerce, UX]
---

My starting question was simple. For years we have made websites easier for search engines to read. If more and more of our visitors are AI agents, what does it take to make a site easy for _them_ to use? Call it AI search optimization, or just being agent friendly.

That question led me to **WebMCP**, a proposed web standard that Chrome is testing right now. I spent a day reading the docs, watching the Google I/O demo and thinking about how it would fit a storefront like the one I will be working on at Plantasjen. These are my notes.

<aside class="post-callout">
<p class="post-callout-title">The short version</p>
<ul>
<li>WebMCP lets a page register <strong>tools</strong> that a browser agent can call, like <code>search_products</code> or <code>set_cart_quantity</code>, instead of clicking around the UI.</li>
<li>It is an <strong>extra interface</strong> to build and maintain. Fix the human experience first.</li>
<li>The API is <strong>still moving</strong>. Several breaking changes landed in the last few Chrome versions alone.</li>
<li>Treat the agent as an <strong>untrusted user</strong>: idempotent tools, confirmation before money moves, and care with user written content.</li>
</ul>
</aside>

## First, a reality check

Adding an agent friendly layer does not make sense if the page is not good for people yet. If the search is slow, the filters are confusing or checkout breaks on mobile, an agent will hit the same walls, just faster. So if a site is still under development, I would treat WebMCP as a side project. Something to explore and try out, but the main functionality needs to be in place first.

The second thing to know: WebMCP is a work in progress, even for the people building it. What we see today is very likely not what we will see in three months. More on that further down.

## What WebMCP actually is

WebMCP is the connection between a **browser agent** and the page that is open in the tab. The page registers tools, each with a name, a description and a schema for its input, and the agent can call them while you are on the site. In a React storefront, those tools can call the same functions the buttons already use.

It borrows its idea from MCP (Model Context Protocol), but it lives in a different place. This comparison from the Google I/O talk made it click for me:

|                | WebMCP                                                  | MCP                                                          |
| -------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| Purpose        | Make a live website agent ready for the user, right now | Make data and actions available to agents, anywhere, anytime |
| Lifecycle      | Ephemeral, bound to the tab                             | Persistent, a server or daemon                               |
| Connectivity   | Browser agents                                          | Desktop, mobile, cloud and web                               |
| UI interaction | Integrated in the browser and aware of the DOM          | Headless and external                                        |
| Discovery      | Tools are registered on the page during the visit       | Agent specific registration flows                            |
| Use case       | Navigate and act on a live web UI                       | Background API actions                                       |

So WebMCP is not a replacement for an API or an MCP server. It is for the moment when you, the user, are on the site and want an agent to help you with it.

## Two ways to build it

There are two APIs, one declarative and one imperative.

### The declarative API: describe your forms

The declarative API is for simpler pages. You add a few attributes to forms you already have, so an agent can understand what the form does and how to fill it in, without guessing from labels and layout.

```html
<form
  action="/search"
  toolname="search_plants"
  tooldescription="Search the plant catalogue by name, type or care needs."
  toolautosubmit
>
  <input
    name="q"
    type="search"
    toolparamdescription="What to look for, like 'pet safe plants'."
  />
  <button>Search</button>
</form>
```

`toolname` and `tooldescription` turn the form into a tool, `toolparamdescription` explains a field, and `toolautosubmit` lets the agent submit it without you pressing the button. I like this one because it costs almost nothing and also nudges you to write clearer forms.

### The imperative API: your own tools in JavaScript

For a more complex storefront, the imperative API is the interesting part. You register tools in code and hand them the functions you already have: search, add to cart, remove from cart, get product info, check stock and so on.

In plain JavaScript it looks like this:

```js
const controller = new AbortController();

await document.modelContext.registerTool(
  {
    name: 'get_stock',
    description: 'Check if a product is in stock at a specific store.',
    inputSchema: {
      type: 'object',
      properties: {
        productId: { type: 'string' },
        storeId: { type: 'string' },
      },
      required: ['productId', 'storeId'],
    },
    annotations: { readOnlyHint: true },
    execute: async ({ productId, storeId }) => getStock(productId, storeId),
  },
  { signal: controller.signal }
);

// Later, when the tool should go away:
controller.abort();
```

In React, Chrome Labs has a small hook called `useWebMCP` in the [use-webmcp-tool](https://github.com/GoogleChromeLabs/use-webmcp-tool) package. It handles registration, cleanup when the component unmounts, feature detection (it does nothing in browsers without WebMCP) and formatting the result for the agent. That means the tools follow what is on screen. A cart tool only exists while the cart is mounted.

```tsx
import { useWebMCP } from 'use-webmcp-tool';
import { useCart } from '../stores/cart';

export function useCartTools() {
  useWebMCP({
    name: 'set_cart_quantity',
    description:
      'Set how many of a product are in the cart. Use 0 to remove it.',
    inputSchema: {
      type: 'object',
      properties: {
        productId: { type: 'string' },
        quantity: { type: 'integer', minimum: 0, maximum: 20 },
      },
      required: ['productId', 'quantity'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false },
    execute: ({ productId, quantity }) => {
      useCart.getState().setQuantity(productId, quantity);
      return useCart.getState().items;
    },
  });
}
```

My idea is to collect these in one place, a `useStorefrontTools` hook, so the whole agent surface of the store is easy to review.

## Where it could fit in a plant store

I think tools should be rolled out in waves, from low risk to high risk.

**Wave 1: product discovery.** Read only tools that help you plan and explore. Search and sort by price, light needs, pet safety, how easy the plant is to care for and pot size. Check stock in a specific store, or show only what is in stock. Nothing here changes anything, so the risk is low.

**Wave 2: a shopping assistant.** Now the agent can build a cart. You give it a budget, describe your garden or your dark hallway, say what matters to you, and it roams the catalogue with the tools and puts together a cart that meets your criteria.

**Wave 3: checkout.** The highest risk. The agent completes the purchase on your behalf. This would be for people who want to try it out and experience how smooth it can be, and who are curious about new ways of buying plants.

Put together, the flow I have in mind looks like this:

<figure class="post-flow">
<ol>
<li><span class="post-flow-who">You</span><strong>Describe what you want</strong><span>"Pet safe plants for a dark hallway, under 800 kr."</span></li>
<li><span class="post-flow-who">Agent and tools</span><strong>Work through the catalogue</strong><span>search_plants, get_product, get_stock</span></li>
<li><span class="post-flow-who">Agent</span><strong>Build a cart and show it</strong><span>Five plants, each with two alternatives</span></li>
<li class="post-flow-decision"><span class="post-flow-who">You</span><strong>Review the cart</strong><span class="post-flow-branches"><span class="post-flow-branch">Change something: back to step 2</span><span class="post-flow-branch">Looks good: go ahead</span></span></li>
<li class="post-flow-risky"><span class="post-flow-who">Agent, with your confirmation</span><strong>Check out</strong><span>The browser asks you before any money moves</span></li>
</ol>
<figcaption>From intent to purchase. Steps 2 to 4 can loop as many times as you need.</figcaption>
</figure>

The part I am most excited about is step 3. A shopping list with five plants, where each plant comes with two alternatives, would be perfect. If the agent can show that in a way you can actually read and compare, it stops being a black box and starts being useful.

## The agent is not a trusted user

The tools use our database, our stores and our backend services like any other browser. That is the point, but it is also the thing to be careful about. The agent has the same access as the user, and it can misbehave. It can read the page and try to do things it should not. So I would not trust it the way I trust a person clicking a button.

A few things I want to think about when designing tools:

- **Idempotency.** Agents retry. If a tool is `add_to_cart`, calling it twice puts two plants in the cart. A `set_cart_quantity` tool gives the same result no matter how many times it runs. The same thinking applies to repeated purchases and re-renders.
- **Prompt injection.** If the agent reads product reviews or descriptions, those could contain instructions written to trick it. WebMCP has an `untrustedContentHint` annotation to flag tools that return content like that.
- **Confirmation for big actions.** The `consequentialHint` annotation marks a tool as high stakes, so the agent or browser can ask you to confirm first. Checkout should always have it.
- **Small, specific tools.** A tool that does one clear thing is easier to describe, test and limit than one that does everything.

## Who brings the agent?

One question I did not have a good answer to: how does the agent get to the page? From what I can tell, the agent runs in the browser, while you are on the site with your own login. That could be an agent built into the browser, or a Chrome extension (Google has an [example extension](https://github.com/GoogleChromeLabs/webmcp-extension/) that does exactly this). Agents have to visit the site to find its tools, there is no central registry. A store could also build its own assistant on top of the same tools. I think that last option is the one many stores will try first, since they control the whole experience.

## Does it actually make things faster?

This is the big question. My hope is that WebMCP reduces the work for both sides. If an agent can call `search_plants` directly, it does not have to render pages, read the DOM, find the right button and click it. Same backend and same database, but without the UI round trips. As more of our traffic comes from agents doing tasks for people, that could matter a lot for both performance and backend load.

But that is a hypothesis, and I would want to test it. Things I would measure, with and without WebMCP:

- **Task completion:** did the agent finish the task?
- **Time to complete** the task.
- **Number of actions** the agent needed.
- **Performance:** fewer requests to the backend, and faster responses.

The [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd) extension and Chrome DevTools show which tools were loaded and how many times each one was called, which is a good start. But testing this is not as simple as a normal deterministic test. The same prompt can give different paths through the store, so we would probably need evals: scoring the agent's results over many runs, not just checking that one click worked.

## How mature is it?

Not very, and that is fine for an experiment. WebMCP is available as an origin trial from Chrome 149, and you can turn it on locally with the `chrome://flags/#enable-webmcp-testing` flag. Chrome's own docs say it is under active discussion and subject to change, and the changelog proves it. In just a few versions:

- `provideContext()` and `clearContext()` were removed in favor of `registerTool()`.
- `unregisterTool()` was removed. You now pass an `AbortSignal` instead.
- `registerTool()` started returning a Promise.
- `navigator.modelContext` was deprecated and then removed. It is `document.modelContext` now.

That last one got me. My own notes from yesterday said `navigator.modelContext`, because that is what half the guides online still show. If you build with WebMCP today, expect to update your code, and read the official update log before you trust a blog post. Including this one.

## Is this the future, or will AI just not need it?

I keep going back and forth on this. On one side, a good portion of web traffic is already AI agents, and I think shopping agents might be the future. If that is true, a store that offers clear, safe tools will be easier and cheaper to shop from than one that forces agents to guess their way through the UI. That sounds a lot like SEO did 20 years ago.

On the other side, models are getting better at using regular websites every few months. Maybe in a year agents read any page well enough that a separate tool layer is extra work for little gain. Or maybe they find a better, more reliable and faster way to talk to storefronts than this.

Where I land for now: WebMCP is worth exploring, but not worth betting the roadmap on. The parts I would do today are the cheap ones, like the declarative attributes on search and filter forms, and good clean functions for search, stock and cart that both the UI and any future agent can use. If the agent world goes another way, those still make the site better for people.

I will keep an eye on it and maybe build a small demo in the UI lab next.

## Further reading

- [WebMCP on Chrome for Developers](https://developer.chrome.com/docs/ai/webmcp), the official docs, with the [declarative](https://developer.chrome.com/docs/ai/webmcp/declarative-api) API and the [API update log](https://developer.chrome.com/docs/ai/webmcp/updates).
- [Kasper Kulikowski's WebMCP demo at Google I/O](https://youtu.be/HdCc-KezQPk), where the comparison table above comes from.
- [webmcp-extension](https://github.com/GoogleChromeLabs/webmcp-extension/), an example agent as a Chrome extension.
- [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd), for trying an agent against your own tools.
- [use-webmcp-tool](https://github.com/GoogleChromeLabs/use-webmcp-tool), the React hook.
