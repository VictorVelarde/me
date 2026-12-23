---
{"dg-publish":true,"dg-path":"Articulos/2026-04-13-programadores-en-simcity/With AI, we programmers already live in SimCity.md","dg-permalink":"en/articles/programmers-in-simcity","permalink":"/en/articles/programmers-in-simcity/","title":"With AI, we programmers already live in SimCity","tags":["ai","agents","productivity"],"dg-note-properties":{"title":"With AI, we programmers already live in SimCity","date":"2026-04-13","categories":"ai","tags":["ai","agents","productivity"],"starred":true,"description":"Programming with AI feels a lot like playing SimCity: multitasking, the control plane, and the programmer's identity crisis.","lang":"en","translation":"/articulos/programadores-simcity/"}}
---

If you've ever played SimCity, you surely already know some of the things I'm going to talk about. If you haven't, better play a round first (even a casual one on your phone…) and then come back and read the post 😄

```table-of-contents
```

## If you're good at SimCity, you'll do fine with AI in the coming years

![sc2000-general.jpg\|A city in SimCity 2000](/img/user/Blog/Articulos/2026-04-13-programadores-en-simcity/media/sc2000-general.jpg)

There's a moment in SimCity when you stop trying to control everything down to the last detail and start to understand the game.

You don't build the houses with your own hands. You don't drive people's cars. You don't carry buckets of water to put out a fire. What you do is **design the system**: zones, infrastructure, policies, flows… And then you let the city run and grow, helped by your advisors. Your role is to guide and monitor everything, so you can step in and improve the city (and that's when you actually *play* and have fun, really)

If you've ever led an engineering team, I'm sure this sounds familiar.

[Andy Grove](https://en.wikipedia.org/wiki/Andrew_Grove) (Intel) nailed the key idea decades ago: *a manager's output is the output of their team, plus that of the teams under their influence*. The manager isn't the one who produces the most individually. It's the one who designs the environment where others produce more, and multiplies their impact.

And I'm convinced that exactly the same applies today to the developer working with AI agents. Your role is to make the software development system at your company work and produce the best it can.

## The problem with (your own) multitasking

Multitasking is a well-documented trap. The cost of context switching is real, your focus gets fragmented, and the end result is always worse than if you had done one thing at a time.

But there's another kind of multitasking nobody criticizes: *other people working in parallel for you*, in a well-coordinated way.

In SimCity, while you read a traffic report, the firefighters put out a fire, the workers finish a road and the citizens go to work. You're not doing any of that yourself: you're thinking about your next **strategic** **move**, or dealing with some one-off **urgent** problem that only you can solve.

That's exactly what happens when your software team works well. And it's exactly what happens when AI agents work well on your project: you can do more at once, because you delegate substantial work to the AI agents. Use that capacity and the agents, up to the point where you still feel in control of what you're doing (watch your cognitive load and energy level), and work hard at learning how to widen your radius of impact.

## Gas Town and AI

In SimCity it's common, as in urban planning in general, to design an industrial district specialized in producing energy and resources for the rest of the city. Again, you don't manage every pipe or power line running to it. You just make sure the area is well connected, funded and not in conflict with the residential zones.

And I don't think it's a coincidence that in early 2026 *Steve Yegge* created a piece of software called [**Gas Town**](https://steve-yegge.medium.com/welcome-to-gas-town-4f25ee16dd04), a system for building software with multiple orchestrated AI agents, meant as an alternative to traditional IDEs.

![gas-town.webp\|Gas Town](/img/user/Blog/Articulos/2026-04-13-programadores-en-simcity/media/gas-town.webp)

Gas Town follows principles similar to SimCity: a mayor who coordinates other agents (also anthropomorphized), there are factories, refineries... and you working with the system from a **control plane**, which is necessarily more and more abstract and strategic (as, by the way, has always happened in computing).

> Gas Town is (still, or maybe forever...) a fairly chaotic and complex tool, and it's a city (sorry, a system) that burns through a lot of tokens... But I'm convinced that several of its ideas will shape the software creation tools of the future. If it sounds interesting, I think it's worth at least trying it and then reading this critical review by *Maggie Appleton*, from GitHub's innovation team: https://maggieappleton.com/gastown

## The control plane

In SimCity, the mayor has a dashboard. They don't see every stretch of gas pipe all the time. They see the indicators that matter: traffic, crime, citizen satisfaction, budget... And they act when something needs their direct and immediate attention. And the mayor probably isn't happy with the city just staying the same. They'll always have one or two ambitious projects they're preparing a plan for and looking for funding… so they work in multitasking mode, split between the medium-to-long-term strategy and the day-to-day operations

![sc2000-indicadores.jpg\|Budget screen in SimCity 2000](/img/user/Blog/Articulos/2026-04-13-programadores-en-simcity/media/sc2000-indicadores.jpg)

And in my day-to-day as a developer I feel something similar: I interact with AI agents and colleagues, looking for the right signals to act on, while keeping a good balance between multitasking and shipping solid blocks of work (whether it's a plan for a new feature, a bug in production or a routine security update).

Right now I use a mix of tools, like the terminal with *tmux* (if something in tech has been alive for almost 20 years and people still use it, it's worth a look, the Lindy effect in its purest form), Claude Code web / desktop, [Craft Agents](https://agents.craft.do/), MCPs for Honeycomb, Postgres or Slack, and my IDE usage has dropped a lot (I use Cursor now, but they're all similar)… but I feel I still haven't found the ideal setup / tool. I'm still looking, and suggestions are welcome, by the way...

I'm convinced that the AI industry, and software development in general, will make progress on this control plane soon. It's badly needed.

But I'm also sure that the signals for action, the key indicator dashboards, will get much better with AI: from plain technical dashboards with hundreds of variables and irrelevant charts + business dashboards with last quarter's data, to dashboards generated by agents, with real-time data and much less noise and more signal:
- Not *"The system is working"*.
- Not *"There are 200 errors in the log"*, now go figure it out...

But something like "*Here are the top 4 problems in your SaaS this week*", put together with the help of AI agents, for example:
	- Latency on API XXX has gotten 15% worse over the last 10 days, and a big customer is due to onboard at the end of the month. Should we kick off an improvement project?
	- Should we prioritize fixing these 5 specific bugs, given that they affect 2 customers at risk of churn who renew this month?
	- The average onboarding time for the latest customer ZZZ has been almost double the average... have they reported a specific problem to customer success / has there been a bug or a one-off platform outage that might have affected their experience?
	- The competition shipped this feature last month. Is it worth launching a quick prototype on our platform to see if we can add it?

## The programmer's crisis, a question of identity

There's something that maybe doesn't get talked about enough in this conversation about AI and the future of technical work: **the identity** of the worker caught up in these changes. We tend to identify with what we do: *I'm a programmer*. And when what we do changes radically, the question gets uncomfortable: if you no longer program line by line, what are you?

The term *programmer* has a very specific anchor and a long history behind it: writing code all day. If agents are now the ones generating the code, the anchor breaks. And with it, part of your identity. That's why a lot of people feel lost, sad or even afraid of the changes AI brings.

I think it's simply about widening the focus and seeing where the real problems are now, where "the game" is. And the big problems are no longer so much in programming something or learning a language to build a system. They're in planning it, designing it with a human vision and, above all, checking that it works and getting value out of it at scale.

If we need labels, I think there are other terms that fit this stage better: engineer, or simply developer:
- *engineer*, in its original sense: "finding ingenious ways to solve problems".
- *developer*: the creator of a technical solution, of a business idea... in short, of a system that works.

Computers give us the foundation to tackle more and more complex problems. But what matters most is what you build, not the specific ritual or tool you build it with.

I think AI doesn't eliminate the developer. It eliminates the *programmer whose value lies only in typing*. The one who survives and thrives is the one who understands systems, makes decisions and knows how to orchestrate the available AI tools toward a tangible, useful result.


## When the fires come...

![sc2000-incendios.webp\|A fire in SimCity 2000](/img/user/Blog/Articulos/2026-04-13-programadores-en-simcity/media/sc2000-incendios.webp)

That said: be ready. Because every now and then the fires will come. In SimCity, disasters don't warn you. Fire, earthquake, tornado or sea monster. Suddenly the whole system you had designed needs direct, urgent, manual intervention.

The same goes for AI agents. There will be times when the context fails, the coordination breaks down or the output is garbage. And that's when you need to be there, with your hands in the code and a deep enough understanding of what you're dealing with to operate and fix the system.

The goal isn't to disappear from the system. It's to have the system built as well as possible, so that your intervention is the exception, not the rule.

> [!note] Learning
> Applicable knowledge has traditionally been forged "in the trenches", through the practice of building those systems in a more manual way... if that doesn't happen during production now, you still have to learn. My advice: read, experiment, ask and ask again... use AI itself to clear up any doubts you may have about what your colleagues or you yourself are generating in the code. If you skip that process, someone will pay the price.

Everything we're living through right now in the software world is just the leading edge of what will soon flood every profession, and I don't think it makes sense to be afraid of it or try to postpone the inevitable.

One of the people I admire most in the software world is *Kent Beck* (creator of XP, TDD...). Well, at 65 this man keeps experimenting and publishing how he works better every day with AI (or, as he calls it, "the Genie") to boost his work... so there are no excuses.

Embrace the change AI brings. The impact of what you'll be able to do is going to multiply. Don't be afraid.
