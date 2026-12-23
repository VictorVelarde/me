---
{"dg-publish":true,"dg-path":"Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/A retro handheld as the dashboard for my AI-powered digital brain.md","dg-permalink":"en/articles/r36s-handheld-digital-brain-dashboard","permalink":"/en/articles/r36s-handheld-digital-brain-dashboard/","title":"A retro handheld as the dashboard for my AI-powered digital brain","tags":["ai","agents","engineering","digital-brain","obsidian","openclaw"],"dg-note-properties":{"categoria":"blog-post","tags":["ai","agents","engineering","digital-brain","obsidian","openclaw"],"title":"A retro handheld as the dashboard for my AI-powered digital brain","categories":["ai"],"coverImage":"Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/portada-r36s-cerebro-digital.jpg","description":"I asked for an app for my retro R36S handheld by voice message, from Telegram, and my AI agent built it. It's now the dashboard of my digital brain.","date":"2026-12-04","lang":"en","translation":"/articulos/r36s-panel-cerebro-digital-ia/"}}
---


![portada-r36s-cerebro-digital.jpg\|My R36S](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/portada-r36s-cerebro-digital.jpg)

I have a retro R36S handheld that I bought to play in spare moments and relive the classics. It had been gathering dust, so recently I added a wifi adapter and asked myself what else I could do with it, inside the system of AI agents and digital brain I've built.

Well, today I've built it an app that lets me see my tasks, my projects, my Claude usage quota, and even the weather forecast, all at the press of a button, without the distractions of my phone and with the sheer pleasure of its physical buttons.

![r36s-panel-inicio.png\|The home screen\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-inicio.png)

And I didn't code it the classic way: it's an app that **I asked my AI agent for by voice message on Telegram**, and I built it together with it without touching the keyboard once. From a basic v1.0 to a pretty slick v5.0 in two days, just by talking to it and testing it now and then, with a cycle of 2 to 5 minutes between having the idea for a feature and seeing it live on the console.

## The base system

- My **digital brain** is an Obsidian vault that I maintain and make use of with AI. My projects and tasks are plain markdown notes with a few key fields in the header, and Obsidian's native *Bases* let me organise them as a *Kanban* board. I use that board, and so do my agents, and every update we make (a status change, for example) is recorded with a simple edit of the file. Everything syncs across my devices through iCloud.
- A *Mac mini* at home acts as the server. That's where the main copy of the vault lives, along with *Neo*, my personal agent built on **OpenClaw**. I always talk to it through *Telegram* from my phone, most of the time with voice notes. It's the most convenient thing there is (and, honestly, I feel more at ease running my own system than using a personal agent from a big company).
- The console, over my home network and SSH, asks the Mac for the data and draws it in the app.

![r36s-panel-nota-hoy.png\|Example of a note's content\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-nota-hoy.png)

Plain text files, a network, SSH and AI... Keeping my system simple, together with the fact that the console runs a Linux derivative with Python, means a 640×480 screen suddenly becomes a very useful device for me. I love being able to put it to this use, with an app so tailor-made and so effortless.

## Zero hacking

A game console isn't meant for this, of course. In fact, my R36S is a clone running an *ArkOS* image built for a different console. It ships with Python 3.7 and no `pip`, and the graphics library had to be rescued from the archive of an old Ubuntu release (yes, pure archaeology 😅).

But the best part is that IT DOESN'T MATTER: all of these things, which would have taken me several hours of research the "classic" way, Claude solved without breaking a sweat in a few minutes.

![r36s-panel-tareas-en-curso.png\|List of tasks in progress\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-tareas-en-curso.png)

Most of my time went into defining what I wanted and testing it:
- A home screen with the essentials at a glance
- A browser for projects and tasks, by status, with access to the details of each note
- A section with the up-to-date weather forecast
- A quick health check of my digital brain / OpenClaw system
- A section to keep an eye on my current Claude quota

![r36s-panel-tiempo.png\|Today's and tomorrow's weather forecast\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-tiempo.png)

## How do I build each version?

For small things there's no need for ceremony: I tell it (almost always by voice) and it does it right then. For slightly bigger things, or when I don't have the console at hand to try them and ideas keep coming, it works better to create a **card on my Kanban board** (the same one I use for all my tasks) and let an AI agent pick it up when it can. When I'm ready to see it, I just test it and validate the work.

AI writes code fast, that's true, but to work "better" there are several classic principles that help:

- **Specification first**, with clear requirements in a note. That's what lets me ask the agent for things without it drifting off course.
- **Git and versions.** Every version is tagged and closed, which lets me keep a clear rhythm of idea - build - test...
- **Logs.** When things get stuck, observability lets you move forward. For example, the app kept crashing every time I pressed A... until adding a log helped me fix it: the A and B buttons were arriving swapped.
- **Least privilege.** It's an app on a local device inside my network, and at first it was read-only. But now I also use it to edit the status of my tasks, so a security review of the final code is always a good idea, along with a restricted SSH key on the console that can only run a single command.

![r36s-panel-sistema-detalle-disco.png\|The state of my digital brain system\|480](/img/user/Blog/Articulos/2026-12-04-una-consola-retro-como-panel-de-mi-cerebro-digital/media/r36s-panel-sistema-detalle-disco.png)

## Put your AI (and your gadgets) to work

An AI agent makes it possible to do things that simply weren't worth the time before. And making use of any hardware you have lying around is now much easier: old phones and tablets, smart TVs, e-ink devices... and why not game consoles.

I think **small, hyper-specialised apps** on small or dedicated screens can be really useful. There are many possibilities, both personal and professional, that I'd like to explore (for example, an app to *monitor agents in software factories*).

Now that building one only takes a few spare moments (and the AI subscription you're already paying for), it's worth trying.

If you try something similar, let me know. Cheers.
