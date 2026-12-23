---
{"dg-publish":true,"dg-path":"Articulos/2026-11-11-la-muerte-de-la-interfaz/The death of the interface at the hands of AI.md","dg-permalink":"en/articles/death-of-the-interface","permalink":"/en/articles/death-of-the-interface/","title":"The death of the interface at the hands of AI","tags":["ai","design","interfaces","generative-ui","ux"],"dg-note-properties":{"categoria":"blog-post","tags":["ai","design","interfaces","generative-ui","ux"],"title":"The death of the interface at the hands of AI","categories":["ai"],"starred":true,"coverImage":"Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/portada-la-muerte-de-la-interfaz.png","description":"A chat isn't enough to carry an application. Why the interface doesn't die with AI, and five levels between the chat and the classic screen.","date":"2026-11-11","lang":"en","translation":"/articulos/la-muerte-de-la-interfaz/"}}
---

![portada-la-muerte-de-la-interfaz.png\|Cover illustration: an AI chat in a web application with embedded interface pieces, a bar chart, a row of buttons and a card with a photo](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/portada-la-muerte-de-la-interfaz.png)
With AI, you don't need an interface anymore. After all, it's expensive to build, it forces you to decide up front which operations you'll allow the user... and, let's be honest, at your startup you don't fully know what they want either. A chat, on the other hand, doesn't limit any use case. So the chat is the best and cheapest way to solve everything. Right?

That's what a lot of people are proclaiming: the death of the "use case", the death of the interface. But is a chat alone enough to carry a real application?

As with almost everything that matters, it depends on the context, and there's no universal answer. But I think I do have a short answer: the chat is a good starting point and a bad end point. In many cases it will fall short.

In this article I explain what I see as the keys, and I talk about five levels or types of interface I observe in the context of AI applications.


## What it gets right

It's worth starting there, because the thesis is partly right:

- A user interface is expensive to design, build and maintain.
- It forces you to decide up front what can be done, and you don't always know what the user wants to do.
- Connecting a model to your backend (for example, to an [MCP server](https://modelcontextprotocol.io), the standard for connecting models to tools and data) gives you a lot of power in very little time. Most of us start there, and it makes sense.

Besides, should we design every future application to be operated by people, and invest in that?

No. It seems clear that many of them can "simply" be data stores + your business processes + a service layer to consume them, accessible remotely by agents. If the agent can achieve its goal that way, and your organization achieves its own, perfect: you don't need anything else.

Does this mean your application no longer needs design?

## The interface isn't just a screen

I want to pause here, because I've always found it really interesting how two terms, **design** and **interface**, carry different meanings depending on the context.

For a lot of people in the industry, the Interface is only the one between the application and the Person, and Design happens only there. But there's design in engineering, in architecture and, of course, in software. For example, designing the interface of an API or an MCP server is one of the most important processes when building a system, whether or not there's a user interface on top: functions that are consistent in naming, size and description, in response formats, in error codes and descriptions... Design in its purest form.

Deciding which actions an agent can take based on its role, what the exact steps of your business processes are, and which rules or exceptions must be met to move forward is also product design.

And the same goes for "the person": your user is no longer always someone sitting at a computer or holding a phone; it can also be an agent. Yes, that agent can be triggered by a user's intent, more or less direct, but also by another agent, or maybe by a simple scheduled daily routine. The assumptions about interface and user from the last twenty years have changed.


## Why chat alone isn't enough

I love reading. And even so, when I use an application, I don't expect to have to read a hellish LLM-generated "**wall of text**". And it's not just a matter of taste: when there's a person on the other side, chat alone falls short, for several reasons.

**Effectiveness.** It's the old war between terminal and screen. If you know exactly what you want and how to ask for it, a precise command in a terminal is the most efficient thing there is (e.g., `rm -rf` to delete files and move on).

But if you're looking at your family photos in an app and want to delete a few, I don't think you just want a command. You'll want a controlled way to browse, open and see details, confirm, and probably undo deletions. A command is efficient, sure, but an interactive interface is far more effective in this case, because it gives you a range of options, feedback and, in short, a more complete experience.

**Perception.** A large part of our brain is devoted to processing what we see, and for years the principles of visual and interface design have been built on that foundation: how human perception itself works. Along the same lines, why do we like to use charts, tables, diagrams, schematics, maps... to interpret complex data? Simple: data visualization lets us understand it faster and make better decisions.

**Trust and brand.** The same could be said of all the digital design work around "brands" (logos, fonts, corporate colors, custom imagery and language styles...), as a way to stand out and build trust in the product or service. That trust will still be very much needed, and if we all repeat the same basic chat in every application, with the same default styles and no personality, we won't be able to build it.

**Business.** In B2C it's clear: a wall of text alone doesn't sell, and apps of this kind haven't abandoned "classic" interface elements (images, buttons, lists, forms, cards...). And then there's the "sale" itself: I don't know, Rick, but if you want to sell me something, I expect you to put in a bit more effort than sending an ugly product description to my chat, as text, pulled from your database's "description" field.

And I'm also talking about B2B software, tools that your SaaS puts in users' hands for their business. If your system relies only on a chat, you'll gain development speed, that's clear. But you'll pay more to operate it, because every interaction costs model calls, and you won't gain anything in user experience. And an unhappy user, with more and more software options within reach, won't come back.

So it makes sense to take advantage of the good parts of all this accumulated knowledge about design and interfaces, not just throw it away. Rather, to revisit it with the new tools.

## So what lies between the chat and the classic screen?

Between the bare chat and the good old application there's a very varied spectrum of interfaces, at different levels of maturity. I sort it into five levels, from the simplest and most controlled to the most open:

1. Basic chat
2. Chat with components
3. Declarative catalog
4. MCP App
5. Generated interface

![tipologias-ui-en-ia.png\|The AI interface ladder: five levels, from "basic chat" to "generated interface", depending on who decides the interface](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/tipologias-ui-en-ia.png)

> [!info] Other classifications
> CopilotKit, for example, distinguishes three types of generative interface (static, declarative and open-ended) that map almost one to one onto levels 2, 3 and 4-5 ([The Developer's Guide to Generative UI in 2026](https://www.copilotkit.ai/blog/the-developer-s-guide-to-generative-ui-in-2026)). I add the basic chat, because after all that's where we all start, and I separate HTML written by the developer from HTML written by the model, because I think the difference in context, in terms of distribution and security, is very relevant.


### (1) Basic chat
![escalera-nivel-1.png\|Level 1 of 5: basic chat](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/escalera-nivel-1.png)

Just text and a turn-based conversation. This is where you start, and that's fine.

What you use will depend on your stack, but something I highly recommend is Vercel's AI SDK with Next.js, plus a good set of patterns and components for AI interfaces, whether your own or from a library like [AI Elements](https://ui.shadcn.com/docs/ai-elements).

As soon as you start working on it a bit more, the "wall of text" will ask for bold, links, tables, the odd image... The good news is that LLMs are fluent in Markdown, "HTML's poor but good-looking sibling", so rendering something rich in your application (I'll assume a web app, for simplicity) will be easy.

**Limitation.** It's still text. Better presented, but text.

### (2) Chat with registered components
![escalera-nivel-2.png\|Level 2 of 5: chat with components](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/escalera-nivel-2.png)

Your chat works, but your product, service or flow asks for more interface: doing everything by typing isn't the most efficient or the most pleasant option. So you consider adding **interface islands** embedded in the chat.

You can usually extend level 1 without trouble, building those pieces as self-contained *frontend components*, for example with React. The model doesn't invent the interface (which is why, in my opinion, it isn't "generative interface" in the strict sense): it chooses which component to show and with what data. This is the pattern Vercel documents in its AI SDK: a tool returns data and a React component renders it according to that tool's state ([Generative User Interfaces](https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces)). It's safe, typed and fits your design system.

**Limitation.** The model can only show what you've registered. But hey, in many cases that's exactly what you need.

### (3) Declarative catalog
![escalera-nivel-3.png\|Level 3 of 5: declarative catalog](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/escalera-nivel-3.png)

One step further: instead of choosing a component, the model composes *an entire screen*, but only with the pieces you've approved. You define a catalog (cards, lists, forms...) and the model returns a structured description of how to combine them. Your frontend interprets it and renders it with your own components. The concept is AI → JSON → UI.

The key is that the model doesn't send code, it sends data. It can't make up a button that doesn't exist in your catalog, and the interface still carries your brand and your design system. There are already serious proposals at this level, like Google's [A2UI](https://www.developer-tech.com/news/google-releases-a2ui-v0-9-standardise-generative-ui/), with renderers for React, Flutter and Angular. Or the [json-render](https://github.com/vercel-labs/json-render) project from Vercel Labs. You gain flexibility without losing control.

**Limitation.** The price is designing that catalog well, which is, yes, design work again.

### (4) MCP App
![escalera-nivel-4.png\|Level 4 of 5: MCP App](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/escalera-nivel-4.png)

A lot of people have traditionally talked about iframes as if they were the plague. But the idea of embedding content, safely, in a medium as dynamic as the Web strikes me as very powerful, and this is where it could make a strong comeback.

An [MCP App](https://modelcontextprotocol.io/extensions/apps/overview) is an MCP extension: besides tools, your server can return a small interactive HTML application that the assistant renders inside the conversation, in a sandboxed iframe, and that can keep talking to your server. One thing to note: you write that HTML, not the model.

What this level gives you is the ability to take your interface to where the user already is, inside their assistant, without them having to come to your application. In January, MCP Apps became an official extension of the protocol, and that same day Claude launched interactive apps from Slack, Asana, Figma and Canva, among others; ChatGPT adopted it that same week ([WorkOS](https://workos.com/blog/2026-01-27-mcp-apps)). For a SaaS, that's almost a new distribution channel.

**Limitation.** You only reach the assistants that support the extension, and you're still the one designing and maintaining that small application.

### (5) Interface generated on the fly
![escalera-nivel-5.png\|Level 5 of 5: generated interface](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/escalera-nivel-5.png)

Here there's no catalog or prepared HTML anymore: the model writes the interface for that specific request, at that moment. It's the only thing that truly deserves the name pure generative interface.

Not long ago it sounded like an AI lab demo, but during 2026 it has reached the three big assistants. Since March, Claude has been generating interactive charts, diagrams and visualizations inside the conversation ([Claude](https://claude.com/resources/articles/claude-builds-visuals)). In August, Google brought generative interface to AI Mode and started showing it in AI Overviews in search ([Relevant Audience](https://www.relevantaudience.com/geo/google-generative-ui-ai-overviews/)). And in October, ChatGPT launched what OpenAI calls Intelligent UI, where the model decides whether to answer with text, with visuals or with interactive components.

An OpenAI product lead summed it up at the launch:

> "ChatGPT has predominantly been a text-based interface", but "the most helpful answers aren't just text."
> — [TechCrunch](https://techcrunch.com/2026/10/07/chatgpt-is-getting-a-lot-more-visual-with-the-launch-of-a-new-interface/)

![receta-en-claude.png\|Claude answers a recipe request with an interactive card inside the chat: a photo carousel of a dairy-free vanilla cake, a servings selector, an ingredient list and a "Get cooking" button](/img/user/Blog/Articulos/2026-11-11-la-muerte-de-la-interfaz/media/receta-en-claude.png)

*A recipe turned into an interactive card inside Claude. Image: [Anthropic](https://claude.com/resources/articles/claude-builds-visuals).*

**Limitation.** It's also the level with the most freedom and the most risk: the result is less predictable, it's hard to stay consistent with your brand, it burns more tokens, it opens a new path for hallucinations, and you're running code nobody has reviewed, so you need good isolation.

On top of that, as [Nielsen Norman Group](https://www.nngroup.com/articles/generative-ui/) warns, an interface that keeps changing loses consistency and is harder to learn, so as an industry we'll have to find a way to bring in expert judgment. Guiding the model on what should appear, what may appear and what must never appear.

For all these reasons, for a business application, I think the other levels cover most cases better today.


## Toward adaptive interfaces?

If the answer isn't universal, how do you choose? I'd think about it with two questions.

The first: who the user is. If it's an agent, what it needs is a good programming interface: clear tools, well described and with understandable errors. If it's a person, everything else comes into play: effectiveness, perception and trust.

> [!info] The agent as user
> And keep in mind that an agent can perfectly well be a process controlling a browser, clicking around as if it were a person. In that case, what will work best for it is also a clear, accessible interface.

The second: what kind of work they do. A task the user has mastered and repeats every day, where the best option is a fast screen or simply a command, is not the same as a new or one-off task, where a conversation helps them get to what they want without having to learn the tool.

To do more, and faster, we need abstractions, and a good interface is exactly that. That's why I think the future isn't about choosing one interface type for the whole application, but about interfaces that adapt to the user's intent at each moment. Conversation to express what they want, components to review and decide, full screens for repetitive work, interface islands wherever they're needed occasionally. And the one figuring out that intent is the model itself, which is why design still matters.

## The interface doesn't die: it changes form

Designing interfaces has never been about painting pretty things on a screen, but about creating a medium for users to solve their problems. AI doesn't change that: it expands it.

AI inside applications is, to a large extent, an interface. If I may, an *intent finder*, and that's why it's so effective. And since it also connects the interface to the company's processes, it lets you do more and do it better. We may not have fully adopted the new tools yet, but it no longer makes sense to build applications the way we did before LLMs.

Still, a bare AI chat can't carry an application of any real size. To build a good experience, build trust and stand out, you'll have to keep designing: your brand, your processes and the screens and interface islands that tie them together, whatever model you choose.

The interface doesn't die. It changes form.

What level is your product at today?
