---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 07 - Profile and license.md","dg-permalink":"en/articles/promptly-07-profile-license","permalink":"/en/articles/promptly-07-profile-license/","title":"Promptly 07 - Profile and license","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 07 - Profile and license","date":"2025-05-20","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Last session in the Promptly series: user profile and prompt licenses.","lang":"en","translation":"/articulos/promptly-07-perfil-licencia/"}}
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


# Session 7

## Starting point
### Goals
The way I see it, the product already has some value. We could add a lot more features, sure, but I think it can already be a simple, useful tool for managing prompts. At this point, I think the interesting thing, before putting in more effort, is to ship it and get feedback.

There's just one last functional piece I'd like to add first: a small **user profile** page + a **license** selector when publishing prompts. If users want to use the app, while still keeping their email private, it seems to make sense for them to have their own little space, one that clearly identifies them as authors and allows for credit / links to other places they manage (for example, a link to the website of a teacher who writes prompts for their subject).

On the other hand, the license of the prompts themselves strikes me as another important aspect. Prompts are often short and get shared as they are, with no expectation of credit of any kind. Other times, though, prompts are collections or much more elaborate lines of reasoning, and their authors want to stay linked to them... Both things can be solved with the user profile + prompt license selector, so I add them to the list and get to work on them, as the last features before launching the app.

### Tasks
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [x] Run a prompt
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [x] Importing prompts
- [x] Domain setup
- [x] Improved prompt list + username
- [x] Prompt collections with tags / search
- [x] Share a prompt
- [ ] User profile
- [ ] Prompt license

Other feature ideas are left for the future, until we see with users whether they're interesting:
- [ ] Prompt settings (output language, tone, etc.)
- [ ] Prompt likes
- [ ] Prompt fork
- [ ] etc.

## Actions

### User profile
Right now users sign up with 3 things: username, email (private) and password. The most flexible way to give authors a voice (space in the UI) is to give them a space. Since I love the simplicity and power of markdown (text, links, images...), I'm going to add a field to the sign-up form for a short "**Bio**" in .md. And while I'm at it, I'll make it possible to change that Bio and the Username from a section for editing the profile.

A user's profile (URL like */profiles/promptly*) can be reached from the single prompt view. I also took the chance to add prompt search within a user's catalogue, and I linked both views. Put together, the feature looks like this:

![promptly_09_profile.gif](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_09_profile.gif)
🔝for rendering I used the `react-markdown` library, which has always worked well for me.

### Prompt licenses
Again, we could make this complicated, but we'll go with a closed list of licenses: the Creative Commons (CC) ones, which I think are the best fit for prompts. And to cover special cases, we'll simply add a catch-all "Other" option, where users can write whatever they want (for example "MIT", but as free text, to keep it simple).

Choosing the license type, from prompt editing (private mode), looks like this:

![promptly_10_license.gif](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_10_license.gif)

## Summary

- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [x] Run a prompt
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [x] Importing prompts
- [x] Domain setup
- [x] Improved prompt list + username
- [x] Prompt collections with tags / search
- [x] Share a prompt
- [x] User profile
- [x] Prompt license

Let's launch https://promptly.es and see how it goes 😄
