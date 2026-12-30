---
{"dg-publish":true,"dg-path":"Articulos/2026-12-30-monitor-de-agentes/A monitor for my AI agents.md","dg-permalink":"articles/ai-agents-monitor","permalink":"/articles/ai-agents-monitor/","title":"A monitor for my AI agents","tags":["agents","claude-code","openclaw","ai"],"dg-note-properties":{"title":"A monitor for my AI agents","date":"2026-12-30","coverImage":"Blog/Articulos/2026-12-30-monitor-de-agentes/media/portada.jpg","description":"I work with several Claude Code and OpenClaw sessions at once, so I built a panel that tells me when my AI agents need me, without hopping from tab to tab.","translation":"/articulos/monitor-agentes-ia/","lang":"en","categories":["ai"],"tags":["agents","claude-code","openclaw","ai"],"review":false,"categoria":"blog-post","estado":"borrador","starred":true}}
---


Like many people these days, I'm constantly working with several [Claude Code](https://claude.com/product/claude-code) sessions, mostly in the desktop app. And for personal stuff, with [OpenClaw](https://openclaw.ai).

In both cases I'm happy to have several sessions and move forward in parallel, but sometimes it isn't obvious when they need my attention.

So I built myself a panel to keep them better under control. This is the current version, the Claude one:

![portada.jpg\|My AI agents panel, below my main screen](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/portada.jpg)

## Optimize your attention

Let's assume you already have the most important thing for your project: a clear idea of what you want to build and how to validate it. Oh, and hardware that's reasonably capable of running AI on several tasks at once, of course. If you don't have that, don't bother with anything else yet.

OK, got it? Then I think the next most important thing is to optimize your **attention**. What should your (hopefully valuable) attention go to?

With several agents in parallel, producing code is no longer the hard part, but coordinating each process well and validating the results is. Hopping from tab to tab, in endless "human polling", is probably not the best use of your time.

What does seem more useful to me is a **panel** that automatically tells you about your agents, their progress and whether they need you. After all, if we're heading towards "software factories", let's give ourselves mechanisms similar to the ones that have worked in industrial control for decades: panels, visual / audible alerts... Let the system tell you where to look, instead of always having to go looking yourself, don't you think?

## The screen

I first tried it with a *reTerminal Sticky*, a 3.97" e-ink screen, and the [Agent Jam](https://github.com/alxv2016/agent-jam-sticky) firmware. It's easy to connect to Claude Code sessions and get some basic interaction, like accepting permissions. The mascot shows up typing, jumping... It's neat, I won't deny it, but it wasn't enough for me: the animation is slow (e-ink refreshes slowly), I missed color and, above all, the screen is very small.

![agent-jam.jpg\|Agent Jam on the reTerminal Sticky\|360](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/agent-jam.jpg)

When Santa brought me the Wisecoco Mini IPS HD 11.3" monitor, I saw it much more clearly: color, a bigger size and an ideal form factor, so I got going with Claude to build it.

![panel-openclaw.jpg\|My monitor for OpenClaw\|960](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/panel-openclaw.jpg)

Going at it hard for an afternoon, I built a really useful agents panel based on [Übersicht](https://tracesof.net/uebersicht/). No server, no database: it only reads what the agents themselves already produce, on disk or over SSH.

Here are a few more details about this panel, in case they help you build something similar or give you ideas.

## The system

Technically, Claude (the one that built it) followed Übersicht's recommendation, a macOS app that draws web widgets on the desktop: a widget is a JS module with a *command* (a shell command) + a React *render*, refreshed at a regular interval (every 3 seconds, in my case).

For Claude Code, the script reads the local transcripts (`~/.claude/projects/*/*.jsonl`) and looks at the last message of each session: if a tool is waiting for permission or the message ends in a question, it needs me. It's a heuristic, but it works for me. For OpenClaw, the script asks my gateway (on another machine) over SSH, and it works just as well.

Could you build a fancier panel with a native Swift UI, or make it more reliable with hooks? Sure, but the most basic version already covers what I need perfectly, so I didn't want to invest more time in it.

> [!abstract] Wisecoco vs Mac
> This monitor, which I'd say is aimed more at gamers / Windows, offers 1920×440 natively. But even after fixing the EDID (the sheet the monitor uses to tell the Mac which resolutions it supports), I couldn't get that resolution on macOS (it flags them as "Unsafe" over both HDMI and USB-C), leaving it at a stretched resolution that isn't very practical.
>
> Well, the fix was suggested by Claude itself: compensate with an inverse distortion in CSS, through scaling, so the panel shows up with the right proportions. And it worked perfectly, first time.

The key, in case you have a similar screen: I draw on a 1920×440 canvas, shrink it to half horizontally and then stretch it ≈1.23 vertically, the inverse of the stretch the monitor applies:

```jsx
const S = 1080 / 440
<div style={{ width: 1920, height: 440, transform: `scale(0.5, ${S / 2})`, transformOrigin: 'top left' }}>…</div>
```

Where I did spend a bit more time was polishing a few details to improve the experience:

- **Color and motion:** the panel uses orange when something needs my attention, green for items in progress and grey for finished sessions. And the mascot moves to catch my peripheral vision when it needs me. If no action is needed, the screen doesn't call for me and goes unnoticed.

![te-necesita-en.png](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/te-necesita-en.png)

![pets.gif\|350](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/pets.gif)

- **No alert overload:** having something next to the main monitor blinking all the time makes no sense; it causes alarm fatigue. When attention is requested there's a short visual burst + a soft notification sound. After that, the UI switches to a "calm heartbeat" and a shorter reminder every 3 minutes, so I don't miss it.

- **Card size and parallelism:** card size adjusts automatically to the number of active sessions: with 1 or 2 sessions I get large text and plenty of room. From 3 on it shrinks, at 5 it moves to two rows and at 7 or more the detail line disappears (except on the ones that need me), so it calls for more pause and attention.

![terminado-en.png\|With 2 sessions, large cards: Clawd (the Claude Code mascot) happy to have finished both](/img/user/Blog/Articulos/2026-12-30-monitor-de-agentes/media/terminado-en.png)

- **Shortcut to action:** my screen isn't a touchscreen, but I added a shortcut to open, with a single click, the specific session that needs my attention. Claude already has a deep link; in OpenClaw it's a WIP feature (I make do with the browser view).

- **Child threads:** nesting subagents is very useful to me for some complex tasks. To save space, on my panel they fold into the parent's card, and only the one that needs me gets promoted to its own card, with a reference to the parent.

I've been using it for a few days and I honestly find it very useful. What I value most is that the screen gives me control and, at the same time, puts a natural physical limit on parallel work: if the cards get too small, I probably have too many things open at once.

And even if you don't have a monitor like this one, I think some of these ideas work for other alert systems or AI widgets.

What about you, reader? How do you manage your attention with several agents?
