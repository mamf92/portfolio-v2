---
title: Is WebMCP the new SEO?
date: 2026-12-22
summary: WebMCP lets a website give AI agents their own tools to work with. I look at how it works, how it could be used in a plant shop, and whether the gains in performance and token use make it worth the extra work.
tags: [WebMCP, AI agents, E-commerce, UX]
---

My exploration started with a question: how can a website be search engine optimized in a world of AI? Perhaps the better term is AI search optimized, since an increasing share of the visitors might be agents working on behalf of a person.

That question led me to WebMCP, a proposed web standard that lets a website offer tools directly to an AI agent. As a former teacher I like to begin with the basics, so I will first explain what it is, then look at how it could be used in an online store, and finally discuss whether it is worth the effort.

## The user experience comes first

If the user experience of a page is already lacking, adding WebMCP makes little sense. An agent-friendly layer will not repair a poor search or a confusing checkout. For a page that is still under development, I would treat it as a side project: something to explore and learn from, while the main functionality takes priority.

It is also worth remembering that WebMCP is a work in progress, even for the people developing it. What I describe here may not be the version you meet in three months.

## What is WebMCP?

WebMCP is a connection between an AI agent in the browser and the page that is currently open. The page provides a set of tools, each with a name and a description, and the agent can call them to complete tasks such as searching for a product or changing the quantity in a cart.

Without these tools, the agent has to interpret the page, locate the right button and click it, much like a person would. With a tool, it can call the function behind the button directly.

The name is easily confused with MCP, the Model Context Protocol, which solves a related problem in a different place. [Kulikowski (2026)](https://youtu.be/HdCc-KezQPk) compares the two like this:

|                | WebMCP                                             | MCP                                        |
| -------------- | -------------------------------------------------- | ------------------------------------------ |
| Purpose        | Make a live website ready for agents               | Make data and actions available to agents  |
| Lifecycle      | Lives as long as the tab is open                   | Runs all the time on a server              |
| Connectivity   | Agents in the browser                              | Desktop, mobile, cloud and web             |
| UI interaction | Part of the browser, and knows what is on the page | No UI, runs outside the page               |
| Discovery      | The page registers the tools when you visit        | Each agent has its own way of registering  |
| Use case       | Use a live website                                 | Do things through an API in the background |

_Note._ Adapted from [Kulikowski (2026)](https://youtu.be/HdCc-KezQPk).

The main difference is that WebMCP belongs to a page the user is visiting, while MCP runs independently of any page. It is still an additional interface, however, and somebody has to build and maintain it.

## Two ways to implement it

### The declarative API

The declarative API suits simpler pages. You add a few attributes to a form that already exists, which describe its purpose and its fields to the agent ([Klepper & Beaufort, 2026a](https://developer.chrome.com/docs/ai/webmcp/declarative-api)).

```html
<form
  action="/search"
  toolname="search_plants"
  tooldescription="Search for plants by name or type."
  toolautosubmit
>
  <input
    name="q"
    type="search"
    toolparamdescription="What to look for, like 'monstera'."
  />
  <button>Search</button>
</form>
```

The `toolautosubmit` attribute allows the agent to submit the form on its own. That seems reasonable for a search, but I would leave it out of any form that involves a payment.

### The imperative API

The imperative API is a better fit for more complex storefronts. Here you define the tools in JavaScript and connect them to functions you already have, such as searching, updating the cart or checking stock ([Klepper & Beaufort, 2026b](https://developer.chrome.com/docs/ai/webmcp/imperative-api)). A tool for checking stock could look like this:

```js
await document.modelContext.registerTool({
  name: 'get_stock',
  description: 'Check if a product is in stock in a store.',
  inputSchema: {
    type: 'object',
    properties: {
      productId: { type: 'string' },
      storeId: { type: 'string' },
    },
    required: ['productId', 'storeId'],
  },
  annotations: { readOnlyHint: true },
  execute: ({ productId, storeId }) => getStock(productId, storeId),
});
```

For React there is a hook called `useWebMCP`, which handles registration, cleanup, feature detection and formatting of the result ([GoogleChromeLabs, n.d.](https://github.com/GoogleChromeLabs/use-webmcp-tool)).

During my studies I built a small online store together with another student, where the cart was managed with Zustand. A cart tool for a similar store could be written like this:

```tsx
useWebMCP({
  name: 'set_cart_quantity',
  description: 'Set how many of a product are in the cart.',
  inputSchema: {
    type: 'object',
    properties: {
      productId: { type: 'string' },
      quantity: { type: 'integer', minimum: 0 },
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
```

The agent then relies on the same cart, the same backend and the same database as every other customer. The only thing it bypasses is the interface.

Since writing this, I have added tools like this one to that store. [Skretcher](/projects/scretcher) now registers five WebMCP tools in its production build: searching the catalogue, looking up a product, reading the cart, setting a quantity and removing an item. Checkout is still a manual step, and every change to the cart can be undone on the page. You can try it at [skretcher.netlify.app](https://skretcher.netlify.app/), where supported Chrome versions get the tools through an origin trial. The [demo](https://skretcher.netlify.app/?demo=1) gives an assistant the same task twice, first without and then with the tools, and compares the times.

## How it could work in a plant shop

If I were to introduce this in a plant shop, I would do it in three waves, where the risk increases with each one.

The natural starting point is product discovery. The agent could search and sort by price, lighting conditions, pot size, ease of care and whether a plant is safe for pets, or check the stock in a specific store. This would be useful for planning and exploring, and since the tools only read information, little can go wrong.

The second wave could be a more fully fledged shopping assistant. You provide a budget, the location of your garden and any other criteria you want met, and the agent puts together a shopping cart that fits.

In the final wave, the agent could also complete the purchase. The risk is considerably higher here, so I would offer it only to customers who actively choose to try it.

The complete flow could look like this:

<figure class="post-flow">
<ol>
<li><span class="post-flow-who">Customer</span><strong>Says what they want</strong><span>"Plants for a dark hallway, under 800 kr. I have a cat."</span></li>
<li><span class="post-flow-who">Agent</span><strong>Looks through the catalogue</strong><span>Uses the tools for search, product info and stock</span></li>
<li><span class="post-flow-who">Agent</span><strong>Fills a cart and shows it</strong><span>Every plant comes with an alternative and a matching pot</span></li>
<li class="post-flow-decision"><span class="post-flow-who">Customer</span><strong>Checks the cart</strong><span class="post-flow-branches"><span class="post-flow-branch">Change something: back to step 2</span><span class="post-flow-branch">Looks good: go ahead</span></span></li>
<li class="post-flow-risky"><span class="post-flow-who">Agent</span><strong>Completes the purchase</strong><span>Only after the customer has said yes</span></li>
</ol>
<figcaption>The customer can send the agent back as many times as they want.</figcaption>
</figure>

The third step is the one I find most promising. If a shopping list contains five plants, I would like to see one alternative for each of them, and perhaps a pot that would go well with it. The customer gets a real choice, and the store gets a natural opportunity for upselling. The agent does the time-consuming part, while the customer still makes the decisions.

## The agent should not be trusted blindly

An agent has the same access as the user, and it can misbehave. It can also read the page and act outside the tools you have provided. Its input should therefore be validated on the server, just like input from any other visitor.

Tools should also be idempotent, meaning that calling them twice gives the same result as calling them once. If an agent repeats a tool that adds a plant to the cart, the customer ends up with two plants. If the tool sets the quantity to one instead, repeating it changes nothing. This becomes even more important once a payment is involved.

Another concern is prompt injection. Product reviews are written by strangers, and a review could contain hidden instructions aimed at the agent. WebMCP offers a hint called `untrustedContentHint` for tools that return this kind of content, and another called `consequentialHint` for actions with significant consequences, so that the agent or the browser can require confirmation from the user ([Klepper & Beaufort, 2026b](https://developer.chrome.com/docs/ai/webmcp/imperative-api)). Since these are only hints, I would still build a separate confirmation step into the checkout.

## Where does the customer meet the agent?

An agent could live in the browser, in an extension, or in a chat somewhere else entirely, and this affects how much of the website the customer ever sees. [Kulikowski and Yosef (2026)](https://www.kulikowski.me/blog/the-nearly-headless-web) discuss this further in "The nearly headless web", where the central question is "Where is the human looking?". It deserves more space than I can give it here, and it is something I will explore later on.

## Does it improve performance?

According to the Chrome documentation, WebMCP "can significantly improve the performance and reliability of agent actuation" ([Klepper et al., 2026, para. 1](https://developer.chrome.com/docs/ai/webmcp)). In other words, agents should complete tasks on a page faster and with fewer mistakes. The documentation does not include any measurements, but others have tried to put numbers on it.

WindTunnel is a benchmark that lets agents solve the same 49 tasks with different ways of using a website. In its results from October, the typical WebMCP setup was 3.4 times faster and 9 times cheaper than the typical alternative ([Nekuda, 2026](https://github.com/nekuda-ai/WindTunnel)). The difference in token use is also considerable:

| Approach                         | Tokens per attempt | Tasks solved |
| -------------------------------- | ------------------ | ------------ |
| WebMCP                           | 2,502 to 9,793     | 48 to 49     |
| Browser automation code          | 10,503 to 10,982   | 49           |
| Reading screenshots and clicking | 20,560 to 47,141   | 41 to 47     |

_Note._ Median tokens per attempt, shown as the range across the tested setups. Tasks solved are out of 49. One further setup, which read the structure of the page, is left out. Data from [Nekuda (2026)](https://github.com/nekuda-ai/WindTunnel).

These numbers should be read with some caution. Nekuda has a commercial interest in WebMCP succeeding ([Capital & Compute, 2026](https://capitalandcompute.net/blog/webmcp-token-savings/)), and the benchmark compares complete setups, so the interface is not the only thing that differs. Even so, the gap is large enough to take seriously.

The effect on the backend of an online store is less clear. I would imagine that an agent which goes straight to a search tool loads fewer pages, images and scripts than one that has to click its way there. The search itself still reaches the same database, so the gain depends on how many unnecessary requests disappear along the way.

To find out, I would give an agent the same task with and without the tools, and compare:

- whether the task was completed
- how long it took
- how many actions and tokens it required
- how many requests reached the backend

Agents do not always behave the same way twice, so a single test that passes or fails is not sufficient. The task has to be repeated many times and the results scored, which is usually referred to as evals. This is the next experiment I plan to run on Skretcher, measuring how fast and how precisely a language model completes the same shopping tasks with and without the tools.

## A moving target

WebMCP can be tested in Chrome today, either behind a flag or through an origin trial that began with Chrome 149 ([Klepper et al., 2026](https://developer.chrome.com/docs/ai/webmcp)). The API is still changing, which I noticed when preparing this post. My notes referred to `navigator.modelContext`, but this was removed in Chrome 152 and replaced by `document.modelContext` ([Beaufort, 2026](https://developer.chrome.com/docs/ai/webmcp/updates)). If you try the examples above and they no longer work, the list of updates is a good place to look.

## Is this the future?

I think shopping agents might be. Whether WebMCP will be the technology behind them is harder to say. AI models are becoming better at using ordinary websites, and it is possible that they will eventually manage well without a separate set of tools.

Being able to use a website is not the same as using it efficiently, though. An agent that has to interpret a whole page for every step spends tokens each time, and somebody pays for them. As agents take over more everyday tasks, I believe there will come a point where every stone is turned to limit token use. If a store can also spare its backend from unnecessary requests, both sides have a reason to pursue this.

For me, that is enough to keep exploring WebMCP, even if the final version turns out to look quite different. If you want to try it yourself, a search form is a good place to begin: add the attributes, let an agent use it, and compare the result with and without them.

## References

<div class="post-references">

Beaufort, F. (2026, December 14). _WebMCP API updates_. Chrome for Developers. <https://developer.chrome.com/docs/ai/webmcp/updates>

Capital & Compute. (2026, September 26). _WebMCP token savings: Which numbers are real_. <https://capitalandcompute.net/blog/webmcp-token-savings/>

GoogleChromeLabs. (n.d.). _use-webmcp-tool_ [Computer software]. GitHub. <https://github.com/GoogleChromeLabs/use-webmcp-tool>

Klepper, A., & Beaufort, F. (2026a, September 25). _Declarative API_. Chrome for Developers. <https://developer.chrome.com/docs/ai/webmcp/declarative-api>

Klepper, A., & Beaufort, F. (2026b, November 26). _Imperative API_. Chrome for Developers. <https://developer.chrome.com/docs/ai/webmcp/imperative-api>

Klepper, A., Beaufort, F., & Kulikowski, K. (2026, October 7). _WebMCP_. Chrome for Developers. <https://developer.chrome.com/docs/ai/webmcp>

Kulikowski, K. (2026). [Presentation of WebMCP at Google I/O] [Video]. YouTube. <https://youtu.be/HdCc-KezQPk>

Kulikowski, K., & Yosef, L. (2026, December 17). _The nearly headless web_. <https://www.kulikowski.me/blog/the-nearly-headless-web>

Nekuda. (2026, October 18). _WindTunnel: A WebMCP benchmark_ (Version 1.4) [Data set]. GitHub. <https://github.com/nekuda-ai/WindTunnel>

</div>

## To explore further

- [Skretcher](https://skretcher.netlify.app/), my demo shop with WebMCP tools ([source code](https://github.com/mamf92/scretcher))
- [webmcp-extension](https://github.com/GoogleChromeLabs/webmcp-extension/), an example of an agent in a Chrome extension
- [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd), for inspecting and testing the tools on a page
