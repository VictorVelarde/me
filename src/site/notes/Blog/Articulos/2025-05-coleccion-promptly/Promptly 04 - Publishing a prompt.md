---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 04 - Publishing a prompt.md","dg-permalink":"en/articles/promptly-04-publishing","permalink":"/en/articles/promptly-04-publishing/","title":"Promptly 04 - Publishing a prompt","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 04 - Publishing a prompt","date":"2025-05-17","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Promptly session 4: sharing and publishing a prompt so other people can see it.","lang":"en","translation":"/articulos/promptly-04-publicar/"}}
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


# Session 4

## Starting point
### Goals
The same ones, mainly about learning while building a simple but useful tool.

### Tasks
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist and retrieve prompts
- [x] Run a prompt 
- [x] Copy a prompt to the clipboard
- [ ] Share a prompt
- [ ] Catalog of public prompts
- [ ] Prompt collections with tags
- [ ] Prompt settings (output language, tone, etc.)

## Actions

### Sharing a prompt
All prompts are *private* by default, which means the app can work as a simple personal prompt repository if you want. But there's no denying that sharing prompts will make the experience much more valuable, so let's make the most of this and build the feature(s) needed to share a prompt publicly.

Having a **public prompt** breaks down into several steps or subtasks. We'll need:
1. *Privacy indicator*: clearly show in the prompt list whether a prompt is public or private
2. *Privacy toggle*: make it easy to change its privacy
3. *Public prompt view*: build a simple page that doesn't require a user and lets you see the prompt's details, including the author
	- If it's public, it's shown
	- If it's private, it doesn't work (404)


- [x] (1) Privacy indicator

Since I need to edit the prompt list anyway, I take the chance to refactor a bit and clean up the component. With help from Copilot and a few manual touches (+ testing, for example with my phone connected)... I get to something like this:

![promptly_05_public_or_private_prompt.png](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_05_public_or_private_prompt.png)


- [x] (2) Privacy toggle

Prompt by prompt, I build the action to Edit the whole prompt. I think it's a good first step: let you edit everything on a new page (and not just the privacy in the list; that can come later if it's useful).

An example of the kind of prompt I use:
```prompt
Que los botones ChatGPT y Copy no floten, sino que vayan dentro de un espacio común, llamado actions o similar, dentro de cada list-item. Que a ese espacio se le agregue una nueva acción, en forma de enlace llamado Edit. Que ese Edit abra una nueva página dashboard/edit-prompt (que se agregue como const en routes.ts). Que la pagina de Edit sea una versión que tome como base la página actual para 'create-prompt', dejando en no editable lo que corresponda (eg. created_at).
```

Before that, I'd tweaked the create-prompt form a bit, to get more space and a Cancel action. For editing, Copilot's Agent mode in VS Code works perfectly, and after a few visual tweaks, the result is a fairly complete experience. 

To keep things simple, I'm removing the 'description' field from the model for now, since I'd say a good title is enough, and it was already optional. I'll also apply the change manually in the DB.

### Prompts

- [ ] (3) Public view of a prompt

Actually, the logical order would be to build the list of public prompts first (the /prompts page) and then the detail (the /prompts/id page). For the first one to work, we'll need to add another Policy in the DB, where any user can read the prompts that are is_public
```sql
CREATE POLICY "Enable read access for all users on public prompts"
ON public.prompts
AS PERMISSIVE
FOR SELECT
TO PUBLIC
USING (
  is_public
);
```

And that's how we make progress, especially on the first part: the home page now shows a link to the catalog, and it can already be used, reading the latest 20 items (no search, tag filters, etc. for now)

![promptly_06_app_with_public_catalog.gif](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_06_app_with_public_catalog.gif)


## Summary
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist the prompt
- [x] Run a prompt 
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [ ] Share a prompt 
- [ ] Prompt collections with tags
- [ ] Prompt settings (output language, tone, etc.)
