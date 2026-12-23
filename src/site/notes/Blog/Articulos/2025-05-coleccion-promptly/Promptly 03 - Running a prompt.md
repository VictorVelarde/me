---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 03 - Running a prompt.md","dg-permalink":"en/articles/promptly-03-running","permalink":"/en/articles/promptly-03-running/","title":"Promptly 03 - Running a prompt","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 03 - Running a prompt","date":"2025-05-16","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Promptly session 3: thinking about the product's users and building the action to run or copy a prompt.","lang":"en","translation":"/articulos/promptly-03-ejecutar/"}}
---


<div class="transclusion internal-embed is-loaded"><div class="markdown-embed">



[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 01 - Project kickoff\|Promptly 01 - Project kickoff]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 02 - Listing prompts\|Promptly 02 - Listing prompts]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 03 - Running a prompt\|Promptly 03 - Running a prompt]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 04 - Publishing a prompt\|Promptly 04 - Publishing a prompt]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 05 - Importing prompts\|Promptly 05 - Importing prompts]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 06 - Searching prompts\|Promptly 06 - Searching prompts]]
[[Blog/Articulos/2025-05-coleccion-promptly/Promptly 07 - Profile and license\|Promptly 07 - Profile and license]]


</div></div>


---

```table-of-contents
```



# Session 3

## Starting point
### Goals
The same ones, mainly about learning. But today I decide to do a bit more research and think in more detail about the product's users, before going any further with the build.
#### What similar things are out there?
If this were a business, I'd have started here, of course 😄... Looking at similar things on the market, there seem to be a few "marketplaces" for buying and selling prompts (like **PromptBase** or **FlowGPT**...), and also a free and interesting list of prompts in English, called [awesome-prompts](https://github.com/f/awesome-chatgpt-prompts). It looks interesting, but contributing prompts commit by commit doesn't seem like an easy flow for non-technical users.

Built on that repo and list there's http://prompts.chat, a free app that lists them and also lets you run them, passing them as a parameter to several LLMs and opening tabs to the online models (e.g. https://github.com/copilot).

That last part, the way to **quickly run a prompt from the app**, opening a new window, does strike me as a *key feature*, so I'm going to build it. It was obvious, but I hadn't paid attention to it at first because I thought it would require running things online, or in other words, having API keys for the models (= adding costs), but as a gateway it works perfectly for me.

#### Some ideas about the product
**Sharing**
People already create prompts and share them... and that trend is only going to grow. How do they do it right now? Manually, in fact 100% manually: the creator sends the text to someone in a message, on social media, etc...
- (+) Pros
	- it's simple and it works
- (-) Cons
	- In "manual mode" the "original authorship" gets lost
	- There's no place for feedback
	- cataloguing is left to the recipient (if they want to come back to the prompt later and run it again, they'll have to manage them on their own). At best, the tool's history will let them get it back, but today (for example in ChatGPT) that's a mess, even more so if the person (like me) likes trying several prompts and keeps jumping from one to another (often because they run out of each platform's free tier).
	- If you use the app's native 'share chat', the prompt is tied to the tool. In general, and as a rule for everything: *keep control of your information*, and make sure it can move across several tools (in this case, several LLMs, easily), avoid vendor lock-in...
	-  In general, the experience could be better

**Collections and learning**
Some thoughts out loud:
- (a) *prompt series:* a prompt is very useful, but it's usually just the starting point; the interesting part tends to be a more elaborate series, with linked questions. Would it make sense to link prompts to each other linearly, in collections meant to be run in order?
- (b) *learning*: prompts can be used for work, for fun... but without a doubt one of the main uses I see for them is learning (self-directed or guided). Would it make sense to build collections of learning prompts on a topic?

The data model could get bigger and cover things like 'ordered collections of prompts', for example. But again... *what's the simplest thing that could work?* I'd say **tags**; we've already added the field to the prompt in the DB, and they can be the simplest way to group prompts, so that will be the next thing we work on (after running prompts). Also, if you want order, it can be as easy as using a tag, for example "programming-course", and then using names like "01 - First topic", "02 - Second topic", etc.

After this brainstorming / research part, the tasks and their order would end up as something like this **mini-roadmap**:

### Tasks
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [ ] Run a prompt
- [ ] Copy a prompt to the clipboard
- [ ] Share a prompt
- [ ] Catalog of public prompts
- [ ] Prompt collections with tags


## Actions

### Running / copying a prompt
From the app, and easily. I'm sure you could use the API (first asking the user for their credentials and storing their API-KEY in Supabase, obfuscated), but... *what's the simplest option?* Opening a new external window with ChatGPT and the prompt text. This is trivial, using the URL that lets you pass it as a queryParam: https://chatgpt.com/?prompt=thePrompt. Couldn't be easier 😋.

In some cases, the user will be better off copying it to run it some other way (e.g. in a local app), so let's also build a *Copy to clipboard*, which is trivial.

## Summary

At this point, the app works and looks like this:
![promptly_04_run_in_chatgpt.gif](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_04_run_in_chatgpt.gif)


Against the task list, this is where things stand at the end of the session:
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [x] Run a prompt
- [x] Copy a prompt to the clipboard
- [ ] Share a prompt
- [ ] Catalog of public prompts
- [ ] Prompt collections with tags
