---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 06 - Searching prompts.md","dg-permalink":"en/articles/promptly-06-searching","permalink":"/en/articles/promptly-06-searching/","title":"Promptly 06 - Searching prompts","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 06 - Searching prompts","date":"2025-05-19","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Promptly session 6: an improved prompt list with usernames, and collections with tags so prompts can be searched.","lang":"en","translation":"/articulos/promptly-06-buscar/"}}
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


# Session 6

## Starting point
### Goals
- No changes
### Tasks
As we pointed out in previous sessions, tag handling looks like an important piece, so we'll work on it in this session. However, given the current experience with the prompt list, it doesn't seem to make sense to show all the info and actions in the list (for clarity, for query speed...). It would be better to show that info in the detail view of each individual prompt, so first I'm going to make a few adjustments and simplify the prompt list.

- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [x] Run a prompt 
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [x] Importing prompts
- [x] Domain setup
- [ ] Improved prompt list + username
- [ ] Prompt collections with tags
- [ ] Share a prompt 
- [ ] Prompt settings (output language, tone, etc.)

## Actions

### Improved prompt list + username!
Just the *prompt's name, author and date* in the list would be ideal; there's only one small problem 😄: with the current sign-up (email and password), there's no username, just an email.

At this point, I think it's reasonable to ask for it as an input and save it when the user signs up, like the typical unique *username* on any social network. For privacy reasons, I don't think it's right to show the email of the people who sign up; it's only needed to validate the sign-up / sign-in, and if you share it, it can end up attracting spam or unwanted emails.

I lean on ChatGPT a bit, just enough to find out that Supabase doesn't offer the feature out of the box; you have to put some work in and know what you want (precisely because exposing users' emails or other data is a sensitive matter). I come across this [reference](https://stackoverflow.com/questions/78550922/how-do-i-authorise-users-with-username-in-supabase), which in turn points to **Supabase**'s recommended guide for [user-data](https://supabase.com/docs/guides/auth/managing-user-data), and I follow its approach: basically a trigger and a new table to keep users and their names separate but in sync.

> [!info] 
> By the way, when I went to look at some WIP changes, I realized I don't have a debugger for the server side (I do for the client, with Chrome). Following the NextJS guide, you can set up both in VS Code: https://nextjs.org/docs/pages/guides/debugging#debugging-with-vs-code, and with this in place the project is easier to work on.


This is the simplified view:
![promptly_07_simple_public_list.png](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_07_simple_public_list.png)

### Prompt collections with tags / search
Tags are a central piece, but alongside them, and to have a good catalog, there are certain things that have to be in the product, no matter what, so with some help from ChatGPT and GPT-4.1 in VS Code, I implement the following features:
- **1. pagination**
- **2. search by title**
- **3. search by tag**
- **4. sorting** (asc / desc, by title and date)

#### Search UX
Since the end goal is to make prompts easy to share, it's useful to *persist the state in the URL*, which makes searches easy to share too...

I also spent a while thinking about the user experience for tags. For example:
- I considered making the tag search not exact, but case-insensitive
- different ways of selecting tags in the UI
- ...

After looking at how other products do it, I decided to go with an approach I really like and that's simple: *labels in GitHub*. Basically, the search box lets you type a very simple syntax (label:labelName), and that makes it easy to add them to the search; in my case I implement it as tag:myTag. The same system can be extended to other properties in the future (for example, searching by user, with user:username).

On the other hand, to apply them, you just click on the tag wherever it shows up assigned (allowing something like "find similar"): the search box and the URL will always stay in sync. For the filter, I play around with the UI for a while and settle on a simple dropdown, to the right of the search box.

The experience for this part looks something like this:
![promptly_08_tags_search.gif](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_08_tags_search.gif)

### Sharing a prompt
Once search is properly sorted out, the key page is the *public view of the prompt*. A simple, read-only page to show the prompt itself, which I implement quickly. The URL will be /prompts/[id_prompt]

Since it's meant as a public page, for sharing a prompt on a social network for example, it's useful to give it server-side metadata, based on a standard like *OpenGraph*. NextJS makes it easy to use its *generateMetadata* function so the right previews are generated when sharing.

## Summary
The product is taking shape... It includes:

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
- [ ] Prompt settings (output language, tone, etc.)
