---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 01 - Project kickoff.md","dg-permalink":"en/articles/promptly-01-kickoff","permalink":"/en/articles/promptly-01-kickoff/","title":"Promptly 01 - Project kickoff","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 01 - Project kickoff","date":"2025-05-14","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"starred":true,"description":"Kicking off Promptly, a side project for managing AI prompts: the problem, the challenge, the goals and the first tasks. First post in the series.","lang":"en","translation":"/articulos/promptly-01-arranque/"}}
---

With this post I'm starting a series about building a side project I've called Promptly, for managing AI prompts. I'll link the posts here as I publish them, so it's easier to move between them.

If you'd rather just try it, go to https://promptly.es. If you're curious about how I built it, read on.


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

# Goals

## Problem / Opportunity
- Asking AI models good questions (usually through interfaces like ChatGPT, Claude, etc.) is sometimes hard.
- The LLMs behind them are very powerful, but also very open-ended, and there's still little collective experience on how to use them.
- Starting from a question / prompt can help a lot and serve as inspiration to explore / dig deeper following that model.
- People are sharing their prompts more and more (for example on Twitter, LinkedIn, etc.)
- There are several online options for storing prompts, but most follow a marketplace model (and they're also in English, which is a barrier for some people).

## Challenge
- Creating a place to manage prompts, and to easily share, discover and try new ones, could be really useful.
- Building something like this, but also describing the process and the decisions, seems like an interesting professional experience to me, so I'm going to do it through a series of posts, describing what I've done, session by session (as a rough guide, a session can be a block of roughly 1 to 2 hours).

## Process
In each post I'll write up the building process and follow a similar outline:
- 1. Starting point: the requirements at that point (they'll keep changing as we move forward)
- 2. Actions: specific things done in that session to move the project forward
- 3. Wrap-up: a review of the session and its results

Without further ado, let's get to it, with the first work session.

# Session 1

## Starting point

### Goals
At a high level, these would be the **current goals of the project**:
- I want to let people save prompts so they can manage / use them better.
- At the same time, I want to get involved in a project that lets me learn more about some technologies (NextJS, TailwindCSS and others)
- I want to use whatever is simplest and fastest / cheapest.

### Tasks
Let's draw up a first list of **tasks** (or requirements, if you like) to build the project. What I want is to let users save their prompts, but to get there you need a minimum of groundwork first (infrastructure):
- [ ] Sign up to create an account
- [ ] Log in afterwards
- [ ] Persist a prompt

And all of this has to be secure, of course: prompts belong to each user and are private by default.

Right, with this starting point, let's get down to work.

## Actions
### Choosing a platform
#### Firebase
One option I know and that would probably work well is *Firebase*; I've used it for some projects in the past, including handling authentication, persisting JSON (its Firebase engine is NoSQL) and real-time updates, and it works really well, no doubt. I could probably try the new [Firebase Studio](https://cloud.google.com/blog/products/application-development/firebase-studio-lets-you-build-full-stack-ai-apps-with-gemini)... but I'd rather use a standard SQL engine... so I'm going to look at other options on GCP.

#### PostgreSQL on GCP
I've worked with many kinds of databases: SQL Server, Oracle, Postgres, ClickHouse... but as I once read: "*when in doubt, use postgres*". So I took a look at my Google Cloud Platform (GCP) account, and I see that right now a managed Postgres 16 instance, with 2 vCPUs and 8 GB + 10 GB SSD, costs (in Iowa) $0.14/hour, which comes to roughly $102 a month (in Europe GCP is more expensive, and at a unit cost of $0.17 an hour it would go up to almost $125 a month, but for a prototype / side project I'm not too worried about latency).

Even though I have a discount available on GCP, honestly, €0 to get started would sound better to me, and I feel like trying something less enterprise than GCP.

#### Supabase
And that's how I ended up at Supabase, which sells itself as an open-source alternative to Firebase and includes Postgres and a starter plan at $0 / month. So I'm going to give it a go.

- [x] Create the "promptly" project in the West Europe region

> [!info]
   The Supabase plan is nothing to write home about either, we'll see how it performs later. It's the Nano plan = $0 / hour (up to 0.5 GB of memory and a shared CPU) + Disk size: 1 GB

### Creating the app
There are lots of ways to do it these days, but I feel like going deeper into NextJS. A "normal" NextJS project can easily be created locally with
```shell
npx create-next-app@latest
```

But 'templates', pre-configured starters, are also supported. That's the case with Supabase, since there's an **official template** that makes getting started easier:

- [x] Create the NextJS project with the official Supabase template
```shell
npx create-next-app@latest -e with-supabase
```

#### The template
The template looks good, with clear instructions on the home page to get the project properly connected to the environment, and even a built-in sign-up form + Sign in.

The project includes:
- A home page that logs in and checks it has access to the project
- A header with the usual Sign in / Sign out
- A Sign up form
- A private page (/protected)

Technically, the template includes this stack:
- dependencies:
	- next: latest (15.3.1 today)
	- react: 19.0.0
	- @supabase/ssr: latest (0.6.1 today)
	- @supabase/supabase-js: latest (2.49.4 today)
	- @radix-ui/react-`\*`: several UI packages. [See here](https://www.radix-ui.com/primitives/docs/overview/introduction)
- dev
	- typescript: 5.7.2
	- tailwindcss: 3.4.17

And there's a .env file that can easily be used as a template to connect to the real Supabase project from your local machine (`env.local`), just by filling in these variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key-to-connect-see-supabase-dashboard
```

- [x] Configure the NextJS project against Supabase and create the first user
To test the template and the private area, I go ahead and create a user for myself. You can view the app locally and play with it easily, like any other NextJS project
```shell
npm run dev
```

### First deployment
OK, we're starting with the template as is, no changes, but it's always nice to see the product running in a real environment. You could use several platforms, but the most natural one for NextJS is still Vercel, as the template recommends. Since I already have a free Vercel account, I go ahead and link my local git project with these steps:

- [x] Push the git project to GitHub (link and push the local repo, initialized by the template)
- [x] Set up the project in Vercel, importing that GitHub project (in this case, I name the Vercel project the same as the repo: "promptly").
- [x] For everything to work properly in other environments (beyond localhost:3000), you need to configure the right URL redirects for the domains in use.
 
The template itself detects and suggests the URLs, which is a really nice DevX touch from Supabase:

```
This particular deployment is"production" onhttps://promptly-m15aqmuuq-velardev-projects.vercel.app.

You will need to [update your Supabase project](https://supabase.com/dashboard/project/_/auth/url-configuration) with redirect URLs based on your Vercel deployment URLs.

- http://localhost:3000/**
- https://promptly-gilt.vercel.app/**
- https://promptly-gilt-*-[vercel-team-url].vercel.app/** (Vercel Team URL can be found in [Vercel Team settings](https://vercel.com/docs/accounts/create-a-team#find-your-team-id))
```

## Summary
At this point, we have:
- A "promptly" project in Supabase, empty for now
- A private "promptly" repo on GitHub, with the NextJS project from the Supabase template
- A "promptly" project in Vercel, linked to GitHub, to host the app.
- The project deployed for the first time at a public URL

![promptly_01_template_deployed_to_vercel.png](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_01_template_deployed_to_vercel.png)


Against the initial task list, we end the session with something like:
- [x] Sign up to create an account
- [x] Log in afterwards
- [ ] Persist and retrieve prompts
