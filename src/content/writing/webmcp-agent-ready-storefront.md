---
title: Is WebMCP the new SEO?
date: 2026-12-22
summary: I did a quick dive into WebMCP, a new way for websites to give AI agents tools they can use. This is how I understand it, how I would try it in a plant shop, and why I am not sure it will last.
tags: [WebMCP, AI agents, E-commerce, UX]
---

My idea started with a question: how can a website be search engine optimized in a world of AI? Or maybe I should call it AI search optimized.

That is how I ended up reading about WebMCP. I used to be a teacher, so I will try to explain it as simply as I can. I am still learning this myself, and some of it will probably be outdated soon.

## Fix the page first

If the user experience on your page is already lacking, adding WebMCP might not make sense. An agent does not help much if the search is bad or the checkout is broken. If your page is still under development, I would keep this as a side project. Try it out and have some fun with it, but get the main functionality in place first.

WebMCP is also a work in progress, even for the people developing it. What I describe here might not be how it works in three months.

## What is WebMCP?

WebMCP is a connection between an AI agent in the browser and the page you have open. The page gives the agent a set of tools, and the agent can use them to complete tasks. A tool can be "search for a product" or "change the amount in the cart".

Without tools, the agent has to look at the page, find the right button and click it, a bit like you and I do. With a tool it can call the function behind the button directly.

You may have heard about MCP already. The names are easy to mix up, so I found this comparison from the Google I/O demo useful:

|                | WebMCP                                             | MCP                                        |
| -------------- | -------------------------------------------------- | ------------------------------------------ |
| Purpose        | Make a live website ready for agents               | Make data and actions available to agents  |
| Lifecycle      | Lives as long as the tab is open                   | Runs all the time on a server              |
| Connectivity   | Agents in the browser                              | Desktop, mobile, cloud and web             |
| UI interaction | Part of the browser, and knows what is on the page | No UI, runs outside the page               |
| Discovery      | The page registers the tools when you visit        | Each agent has its own way of registering  |
| Use case       | Use a live website                                 | Do things through an API in the background |

It is still an extra interface that you have to build and look after.

## Two ways to add it

### The simple one: describe your forms

The first way is called the declarative API. You add some extra attributes to a form you already have, so the agent understands faster what the form is for.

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

With `toolautosubmit` the agent can also submit the form by itself. That is fine for a search, but I would not put it on a payment form.

### The flexible one: make your own tools

The second way is the imperative API, and it fits better when the shop is more complex. Here you write the tools in JavaScript and give them functions you already have, like search, add to cart, remove from cart or check stock.

This is a tool that checks if a product is in stock:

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

If you use React, there is a hook called `useWebMCP` in the package [use-webmcp-tool](https://github.com/GoogleChromeLabs/use-webmcp-tool). It registers the tool, cleans up after itself, checks if the browser supports WebMCP and formats the result.

During my studies I made [a small online store](/projects/scretcher) together with another student, with the cart in Zustand. A cart tool for a store like that could look something like this:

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

The agent uses the same cart, the same backend and the same database as everyone else. It only skips the button.

## How I would try it in a plant shop

I would not build everything at once. I think I would do it in three waves.

The easiest place to start is product discovery. The agent can search and sort by price, light, pot size, how easy the plant is to take care of, and if it is safe for pets. It could also check the stock in one specific store. You could use this for planning and exploring, and the agent does not change anything.

The next wave could be a real shopping assistant. You give it a budget, tell it where your garden is and what you want, and let it roam the page and fill a cart for you.

In the last wave the agent could also complete the purchase. The risk is a lot higher here, so I would only offer it to people who want to try it.

This is how I picture the whole thing:

<figure class="post-flow">
<ol>
<li><span class="post-flow-who">Customer</span><strong>Says what they want</strong><span>"Plants for a dark hallway, under 800 kr. I have a cat."</span></li>
<li><span class="post-flow-who">Agent</span><strong>Looks through the catalogue</strong><span>Uses the tools for search, product info and stock</span></li>
<li><span class="post-flow-who">Agent</span><strong>Fills a cart and shows it</strong><span>Every plant comes with two other options</span></li>
<li class="post-flow-decision"><span class="post-flow-who">Customer</span><strong>Checks the cart</strong><span class="post-flow-branches"><span class="post-flow-branch">Change something: back to step 2</span><span class="post-flow-branch">Looks good: go ahead</span></span></li>
<li class="post-flow-risky"><span class="post-flow-who">Agent</span><strong>Completes the purchase</strong><span>Only after the customer has said yes</span></li>
</ol>
<figcaption>The customer can send the agent back as many times as they want.</figcaption>
</figure>

Step 3 is the one I like the most. If there are five plants on the shopping list, I would like to see two other options for each of them. Then I can swap the ones I don't like, and I still feel like I am the one shopping.

## Don't trust the agent too much

The agent gets the same access as the user, and it can misbehave. It can still read the page and do things you did not make a tool for. So treat what it sends you like you treat input from any other user, and check it on the server.

It can also call the same tool twice. If the tool is "add one to cart", you suddenly have two plants. If the tool is "set the amount to one", you still have one, no matter how many times it runs. The word for this is idempotency, and it matters even more when you get to the payment.

Then there is prompt injection. Product reviews are written by strangers, and someone could write a review with hidden instructions for the agent. WebMCP has a hint you can put on a tool, `untrustedContentHint`, to say that the content should not be trusted. There is also `consequentialHint` for tools with big consequences, like a purchase, so the browser or the agent can ask the user first. They are only hints though, so I would build my own confirmation step too.

## Where does the agent come from?

I am still a bit unsure about this one. As I understand it, the agent can be built into the browser or come from a browser extension, and it works in the tab you have open. If you are logged in, it is working as you. A store could maybe also make its own assistant. I need to explore this more.

## Does it help?

I don't know yet. I would imagine that fewer pages to render and fewer clicks means less work for the browser, and maybe fewer calls to the backend. That could be important if more and more of the traffic comes from AI agents. But a search is still a search for the database, so I would want to test it before I believe it.

I would give an agent the same task with and without the tools, and look at:

- if it completed the task
- how long it took
- how many actions it needed
- how many calls the backend got

Chrome's dev tools can show you which tools were loaded and how they were used. The hard part is that an agent might not do the same thing twice, so a normal test that passes or fails is not enough. You probably have to run the task many times and score the results. This is called evals, and it is something I want to learn more about.

## It changes fast

You can test WebMCP in Chrome today, either behind a flag or through an origin trial, which lets you try it on a real website for a limited time.

I got a good reminder of how new it is while writing this. I had written `navigator.modelContext` in my notes, but that was removed in Chrome 152. Now it is `document.modelContext`. If you try the code in this post and it does not work, check the [list of updates](https://developer.chrome.com/docs/ai/webmcp/updates) first.

## So, is this the future?

I think shopping agents might be. I am less sure about WebMCP. The AI models are getting better at using normal websites, and maybe they soon don't need any extra help from developers. In two months they might have found a faster and more reliable way to use a store.

I still think it is worth trying. If you want to start somewhere, take one search form, add the attributes and see what an agent does with it. And if the user experience is not there yet, start with that.

## Read more

- [WebMCP in the Chrome docs](https://developer.chrome.com/docs/ai/webmcp)
- [Kasper Kulikowski's demo from Google I/O](https://youtu.be/HdCc-KezQPk?si=_ODBBqkTBVa5lCGz)

I also want to explore these two:

- [webmcp-extension](https://github.com/GoogleChromeLabs/webmcp-extension/), an example of an agent in a Chrome extension
- [Model Context Tool Inspector](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd), for looking at the tools on a page
