---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 02 - Listing prompts.md","dg-permalink":"en/articles/promptly-02-listing","permalink":"/en/articles/promptly-02-listing/","title":"Promptly 02 - Listing prompts","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 02 - Listing prompts","date":"2025-05-15","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Promptly session 2: user sign-up and login, persistence and a first UI for listing prompts.","lang":"en","translation":"/articulos/promptly-02-listar/"}}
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



# Session 2

## Starting point

### Goals
They stay as they are.
### Tasks
- [x] Sign up to create an account
- [x] Log in afterwards (identity management)
- [ ] Persist and retrieve prompts

The 3 items above mean the app has to persist data, and do it **securely** (prompts belong to each user and are private by default). In other words, a user lists and sees only their own prompts, and another user sees theirs. Traditionally there are 2 ways to do this: a **dedicated database** (when the user is, for example, in a dedicated environment, or the platform creates one for each account) or the same database / tables with a **robust RLS system** (Row Level Security) that isolates each customer's data. The 2nd one is usually simpler and more cost-efficient, so that's the way we'll go.

🔝Clearly, the functional requirements (managing prompts) necessarily come with requirements of other kinds. With a bare-minimum approach, we'll start with basic security / usability... but later on, if things grow, we'd need to look at others, like system performance or maintainability.

## Actions

### Persistence

- [x] Create the prompts table

The structure will probably evolve, but for a first version, and with some help from ChatGPT, this is the proposed structure, with a single table
```sql
CREATE TABLE prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    description TEXT,
    tags TEXT[],
    is_public BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

In **Supabase** there's no `public.users` table to point the FK at. The Authentication > Users section shows that it does exist, though, with the fields UID, Display name, Email, Provider type, etc. This table actually lives under *auth.users*, so we'll leave out the explicit FK, but we'll have to keep it in mind to handle data integrity (with some kind of manual cascade delete). So we replace `user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE` with a simple `user_id UUID NOT NULL`

- [x] Data privacy

We'll use RLS. To begin with, Supabase (through an AI assistant for SQL that's very useful, by the way) suggests some rules that make a lot of sense, to restrict the SELECT, INSERT, UPDATE and DELETE operations via CREATE POLICY. If we bring in is_public later, we'll create another policy to see shared prompts

```sql
-- Basic RLS
CREATE POLICY "Authenticated users can view their own prompts" 
ON public.prompts 
FOR SELECT 
TO authenticated 
USING ((select auth.uid()) = user_id);

CREATE POLICY "Authenticated users can insert prompts" 
ON public.prompts 
FOR INSERT 
TO authenticated 
WITH CHECK (true);

CREATE POLICY "Authenticated users can update their own prompts" 
ON public.prompts 
FOR UPDATE 
TO authenticated 
USING ((select auth.uid()) = user_id) 
WITH CHECK (true);

CREATE POLICY "Authenticated users can delete their own prompts" 
ON public.prompts 
FOR DELETE 
TO authenticated 
USING ((select auth.uid()) = user_id);
```
🔝Supabase has a UI to define them, but the SQL Editor is more flexible for creating them.

- [x] Run some test inserts / seed data and tests

There are custom libraries for generating test 'seed' data, and lots of ways to do it, but the simplest is to give the create table to any LLM and ask it for N rows, with whatever constraints apply, for example:
```prompt
sql
CREATE TABLE prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    description TEXT,
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);


Generate 10 example prompts for the table above, for the user with id='18e3e69f-9723-462f-8e5f-edfca2e1232b', bearing in mind that I'm using Supabase, on PostgreSQL 15.8
```

🔝By the way, this would be a good example of a prompt to store on the platform, as an example of a Postgres mock generator. ChatGPT generates a compact snippet, with *generate_series*, something like:
```sql
-- Enable pgcrypto if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Insert 10 random prompts
INSERT INTO prompts (user_id, title, content, description, tags)
SELECT
  'the-relevant-user-id'::uuid,
  'Prompt #' || gs AS title,
  'Write a creative piece about ' || 
    (ARRAY[
      'the future of artificial intelligence',
      'a conversation between two trees',
      'a sunken city',
      'the last thought of a robot',
      'a failed time travel experiment'
    ])[floor(random() * 5 + 1)] || '.' AS content,
  'Auto-generated prompt for testing. Ref: ' || md5(random()::text) AS description,
  ARRAY[
    (ARRAY['creativity', 'technology', 'fiction', 'history', 'mystery'])[floor(random() * 5 + 1)],
    (ARRAY['philosophy', 'future', 'ai', 'nature', 'dystopia'])[floor(random() * 5 + 1)]
  ] AS tags
FROM generate_series(1, 10) AS gs;
```

🔝And this runs in Supabase with no problems. Well done, Supabase, well done 💌

We could maybe add an extra tag, to delete them later. Prompt in Supabase itself, which has a text interface called "Assistant": `Update every record in "prompts" and add a "random_mock" tag, keeping the current tags`... hmm, looks like it doesn't work well right now (they say it's in Alpha), so we go to ChatGPT and it generates SQL that works fine:
```sql
UPDATE prompts
SET tags = array_append(tags, 'random_mock')
WHERE NOT ('random_mock' = ANY(tags));
```

### Basic UI for prompts

- [x] List prompts
We now have test data, with 10 prompts for one user, so we can start by listing them and viewing the details of 1 of them.

It's very simple with the server-side Supabase client, the instructions in the template and a bit of help from Copilot in VSCode for the TailwindCSS classes. The result:

![promptly_02_prompts_list.png](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_02_prompts_list.png)

- [x] General: Change the UI to remove references to the template

The bare minimum is removing some buttons and references to the template. There'll still be dead code and things to clean up in the future, but it's enough to move forward. We're going to use Promptly as the "project name"

- [x] Form to save the prompt

It needs a logged-in user, and another page, so it's a good time to think about "routes" more generally for the first time, and the paths users will follow. 

### Routes
So far we have these routes (each one matching a NextJS page.tsx):
**Current**
1. **/**: the "home", for now with the template content and only for users who aren't logged in. We'll probably change the logic, since ideally users will be able to get value from the app even without signing up (but also after doing so: for example latest uploaded prompts, search by tags, votes, etc.). 
2. **/sign-up**: to create the account. Initially, only username & password mode is enabled. Later on we'll consider social login with Auth.
3. **/sign-in**: to log in
4. **/forgot-password**: to recover the password via email
5. **/protected**: the user's private information. At this point, just the user's prompt list
6. **/protected/reset-password**: to complete that password-related flow.

And given what we want to do, this could be a good structure. To keep it simple, let's leave out URL design questions like pagination, filters, etc. (we'll get to those later).


**(a) Public routes**

| Route         | Description                                                             |
| ------------- | ----------------------------------------------------------------------- |
| /             | Public home                                                             |
| /prompts      | Public prompt catalog. Browsable, with filters by tags, name, etc.      |
| /prompts/[id] | Details of a specific prompt. Accessible without logging in.            |
| /sign-up      | User sign-up.                                                           |
| /sign-in      | User login.                                                             |

**(b) Private routes**

| Route                  | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| /dashboard             | Main page for the logged-in user. Can list their prompts, profile, etc.     |
| /dashboard/prompts     | List of the logged-in user's prompts (like the current /protected).         |
| /dashboard/prompts/new | Create a new prompt.                                                        |


### Home with logo
- [x] Basic cleanup of the Home and its "Hero" component (+ stop it from forcing the redirect to the dashboard)
We change the text and create a logo with some help from ChatGPT

```prompt
Make me a simple logo, in SVG, that says "Promptly", with the P standing out more, using something similar to this NextJS one as a reference:

--and-I-paste-the-NextJS-SVG-as-is (omitted)
```

And it generates something to get started...
![promptly_03_home_with_hero.png](/img/user/Blog/Articulos/2025-05-coleccion-promptly/media/promptly_03_home_with_hero.png)

OK yes, it's pretty ugly, but it's enough to get started. Plus, since it's an SVG with fill="currentColor", it also adapts to the template's theme feature (dark mode), so for now 👌.

### Creating and listing prompts
- [x] New structure for the private area (components and a rough UI sketch)

Routes matter, and it's easy to get them wrong. In the template the routes are currently hardcoded, and repeated in several places. We're going to create a "*routes.ts*" file to keep them under control and be able to change them later without breaking things. 

After several refactors, with some help from ChatGPT / Copilot, you can move forward and have a working app for the basic flow: saving and listing a user's prompts in private mode.


## Summary
At this point, we have:
- A basic home, with a hero section + logo, adapted to the project, christened Promptly
- A basic UI structure for the different pages
- The ability to run a user's basic flows: sign-in / sign-up / forgot-password, with username-password
- The feature to create a Prompt with its basic fields and have it persisted
- The feature to list a user's Prompts, thanks to Row Level Security.

If we check the task list, we have:
- [x] Sign up to create an account
- [x] Log in afterwards (identity management)
- [x] Persist and retrieve prompts
