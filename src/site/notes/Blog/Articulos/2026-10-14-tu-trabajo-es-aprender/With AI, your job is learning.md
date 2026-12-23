---
{"dg-publish":true,"dg-path":"Articulos/2026-10-14-tu-trabajo-es-aprender/With AI, your job is learning.md","dg-permalink":"en/articles/your-job-is-learning","permalink":"/en/articles/your-job-is-learning/","title":"With AI, your job is learning","tags":["ai","learning","blog","claude-code"],"dg-note-properties":{"categoria":"blog-post","tags":["ai","learning","blog","claude-code"],"title":"With AI, your job is learning","date":"2026-10-14","categories":["ai"],"starred":true,"coverImage":"Blog/Articulos/2026-10-14-tu-trabajo-es-aprender/media/portada-tu-trabajo-es-aprender.jpg","description":"With AI, your job as a programmer is learning what your user needs and how your system works. The minimum steps to take a feature to production.","lang":"en","translation":"/articulos/tu-trabajo-es-aprender/"}}
---


![portada-tu-trabajo-es-aprender.jpg\|Cover illustration: a path of thin pink and ivory lines connecting a map, code, a review checklist, servers and a book, with a person and a small AI assistant](/img/user/Blog/Articulos/2026-10-14-tu-trabajo-es-aprender/media/portada-tu-trabajo-es-aprender.jpg)

With AI, your job developing software is **more than ever about learning**. Learning what your user needs and learning from your own system.

Traditionally, while you wrote the source files or worked through a tricky bug, you built a set of mental models in your head. The result was always twofold: a tangible one (the source code and, above all, the running system) and a more intangible, internal one, in the form of learning and heuristics, which you probably didn't even notice.

Now you delegate the process of writing the code (and fixing bugs, and more and more things) to AI. This change has happened very fast (I remember being a bit skeptical at first, when I read that Boris Cherny from Anthropic had uninstalled his IDE, but I'm certainly not anymore: in 2026 it's 100% real). And one problem that comes with it is that **those mental models no longer form naturally in your head**. Either you already had them or you'll have to put in the work. This matters for everyone, but especially for more junior developers, who have no experience from the pre-AI era.

Let's start from the premise that this learning will always be gradual, and also that you want to be as productive as possible as soon as possible. So let's talk about the minimum steps to put a feature into production, with some tips for each step.

![ciclo-aprender.webp\|The four steps to take a feature to production with AI: learn to navigate, build the feature with AI, review it as a team and take it to production. What you see in production starts the next round](/img/user/Blog/Articulos/2026-10-14-tu-trabajo-es-aprender/media/ciclo-aprender.webp)

## Learn to navigate

### Make yourself a visual diagram of the system

If you're starting on a new system (or at a new company) and the system isn't trivial (spoiler: it almost never will be), you want a mental map so you can navigate it. Ask your go-to LLM for one and have it produce something visual, but don't stop there. Spend a good while reviewing it (grab a coffee and really analyze it): ask about the architecture, the most complex components, the parts whose design doesn't convince you...

You should be clear on at least 2 views: the logical view of the system + the real view of the components deployed in your cloud.

Make the exploration work iterative: keep asking the LLM questions and gradually improve the diagrams / notes you take. *If you have no idea what to ask… you should get that checked :).* And if you have some organized system for your notes, in something like Obsidian / a digital brain, +100 points.

Obviously, if someone has already written something about it or can walk you through it in a meeting, that will help a lot, so take advantage of it. But ideally do the work first and go to that person with questions already: why was this done this way? What are the most complex parts, the ones that work badly and that we want to change soon?

This also applies on a smaller scale, of course: you can use it at different zoom levels on smaller pieces, like a subsystem.

### Learn the Product

Whatever feature you get: understand it. What it's for and why it matters to the user. *No, really, understand it!* Developers have often built solutions without really understanding what they were doing. And if you already understand it, try to grow that knowledge into related topics (what comes next? How does this fit into the overall flow? Can anything be improved?)

As your knowledge grows, so will the quality of your work and your impact.

## Build the feature with AI

### Don't get skill-itis

A Claude or ChatGPT subscription should be enough. There's a ton of noise online about tweaks, skills, prompts… but my advice is not to get "skill-itis" and drive yourself crazy with a thousand things (which will most likely pollute the context if they aren't clear and well organized). The trend seems to be that as models get more powerful, skills become less necessary, but there will always be at least a minimum about "how your team likes to do things", so there's something you can fine-tune.

### Have a basic development process

In my experience, the key isn't skills but being clear about the development process you want to follow and the key points where you fit in as a human vs what the AI does. This can change depending on your team, experience, habits… there's no silver bullet, but it's good to have at least a basic consensus in the team.

That said, if you don't have a clear process yet, I encourage you to try things like [Addy Osmani Agent Skills](https://skills.addy.ie/). He's a smart guy who has also just moved from Google to Anthropic, so he must know a thing or two.

The two most important points: **a clear initial specification** and **being clear about how you're going to test** that what you built meets it.

### A flexible development style

Learn to read your company's context so you know which development style each case calls for. Sometimes you need to go as fast as possible, when it's about validating an idea. It makes no sense to invest in high quality (yet) if it's just a prototype for 1 or 2 customers, behind a feature flag. The reverse also applies: if, for example, you're working on a project with a payment gateway for automated charges, invest in quality or it will bite you in production, and you don't want to be there.

## Review the feature as a team

### Review your own code

With an LLM, by hand, however you like, but out of respect: don't throw a PR at a teammate without looking at it critically yourself first. Before, you "sculpted" PRs step by step, you knew 100% what they contained, every line, every IF... Now, if you're in a hurry and don't notice, you might sneak a side issue that touches 10 files into the PR (because you discussed it with the agent and it wasn't clear whether it was in scope).

If you have some automated AI review action in your CI, check it before a teammate tells you the same thing, right?

### Put care into your PR descriptions

We all know models open and close PRs like crazy, but also that sometimes it's impossible to understand them clearly from the other side. Clear communication is essential.

I work a lot with interfaces, so +100 to using images or a short video explaining the changes; it always helps a lot. If it's APIs, add some test curl commands / a payload description: anything that makes the reviewer's job easier. Mind you, you can ask your LLM for screenshots, videos, test plans… I'm not saying you should do everything by hand, but you should read / understand / modify everything as you see fit before it reaches a person.

On the other side, as a reviewer, I always expect something like a clear 2-line explanation of what the PR does and some visual support for what it does (screens, architecture diagram…) / a list of the areas it touches. If the author doesn't give you that, well, you know: you can ask the LLM for it as the first thing when you start.

### Test the feature properly

*Yeah, yeah, you test at every step, locally, you have unit tests, integration tests, e2e…* but come on, properly test what you've built at the end (usually in the dedicated environment tied to the PR).

Bonus if you recorded a mini video (Loom-style) and/or asked your LLM for some acceptance tests against the dedicated environment.

## Take the feature to production

### Decide which customers / environments it's enabled for

Here, feature flags and deployment strategies are the key piece. If you haven't worked with these systems, *try them, now!* They're worth every hour invested.

### Keep an eye on migrations

Good management of the data model, and especially of migrations, is one of the keys to any production release. Review them, test them thoroughly. During code review, spend extra time on that part.

AI can help you change the code later, but it can't make up critical business data that you never generated or that you lost to a bug.

### Think about observability from the start

Observability is a key quality of the system, not something you add at the end. Design from the start how the feature will look in production and how you'll be able to observe it (you or an agent, of course).

That means developing with traces especially in mind. Some things you can do:

- Before writing code, ask yourself (or ask your LLM): how will I know in production that this feature works and that people use it? Write down 2 or 3 signals: an event when the flow completes, an error counter, the duration of the new operation...
- Put it in the specification: ask for traces at the key points, with the customer identifier, so they're born with the code and not added later.
- Before merging, with the metrics already active in development or integration, ask your tool (for example Honeycomb) for the feature's dashboard and check that it tells you what you expected.

---

AI is a huge revolution, no doubt, and the techniques will keep changing: what's a skill today will be just another model capability tomorrow. But many principles remain, and three seem especially important to me:

- **Communication:** anyone (your teammate, the reviewer, yourself six months from now, the agent…) should understand what the system does and why.
- **Watching over the key steps:** delegating the writing to AI doesn't mean delegating responsibility. There are points where you're still in charge: the specification, your own code review, the final test and, above all, what happens in production.
- **Value for the customer:** code is always a means. What counts is that what you've built is useful to someone.

And underneath all three, the premise of the whole post: **your job is learning**. AI can write the code, but it can't learn for you. Use it to learn more and better, not to stop learning.
