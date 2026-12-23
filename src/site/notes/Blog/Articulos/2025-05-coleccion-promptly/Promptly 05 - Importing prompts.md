---
{"dg-publish":true,"dg-path":"Articulos/2025-05-coleccion-promptly/Promptly 05 - Importing prompts.md","dg-permalink":"en/articles/promptly-05-importing","permalink":"/en/articles/promptly-05-importing/","title":"Promptly 05 - Importing prompts","tags":["nextjs","supabase","postgresql","ai"],"dg-note-properties":{"title":"Promptly 05 - Importing prompts","date":"2025-05-18","categories":["programming"],"tags":["nextjs","supabase","postgresql","ai"],"description":"Promptly session 5: importing prompts from other sources and setting up the project's own domain.","lang":"en","translation":"/articulos/promptly-05-importar/"}}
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



# Session 5

## Starting point
### Goals
- They don't change.
- However, the more I work on the project, the clearer it is to me that if I want it to be really useful, it needs some good starting content, that is, a catalogue of base prompts, even if people then add their own. That's exactly why I've decided to look for prompts and import them into the system before moving on to new features, and I add this to the task list.
- So far I've used Vercel's 'auto-generated' URLs, aka ugly but free. But a domain of your own is clearly better. I add the domain setup task to my list.

### Tasks
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist the prompt
- [x] Run a prompt
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [ ] Importing prompts
- [ ] Domain setup
- [ ] Share a prompt
- [ ] Prompt collections with tags
- [ ] Prompt settings (output language, tone, etc.)


## Actions

### Importing prompts
The Creative Commons CC0 license on *awesome-chatgpt-prompts* allows free importing, and ChatGPT helps us generate a script for it, based on our field-mapping instructions. I'm comfortable scripting in Python, so I go for it (at this point, I also take the chance to set up the local environment with pyenv, a requirements.txt and a .env file for the credentials).

```python
import pandas as pd
import psycopg2
import os

# Connection parameters
conn = psycopg2.connect(
    host="YOUR_SUPABASE_HOST",
    dbname="YOUR_DB",
    user="YOUR_USER",
    password="YOUR_PASSWORD",
    port=5432,
    sslmode='require'
)

cur = conn.cursor()

# Load CSV from URL
df = pd.read_csv('https://raw.githubusercontent.com/f/awesome-chatgpt-prompts/refs/heads/main/vibeprompts.csv')

# Function to transform each row
def transform_row(row, user_id):
    tags = []

    # Add contributor as a tag if present
    if pd.notna(row.get('contributor')):
        tags.append(row['contributor'].strip())

    # Add techstack, split by commas
    if pd.notna(row.get('techstack')):
        tech_tags = [tech.strip() for tech in row['techstack'].split(',') if tech.strip()]
        tags.extend(tech_tags)

    # Add the extra 'vibeprompt' tag
    tags.append('vibeprompt')

    return (
        row['app'],             # title
        row['prompt'],          # content
        tags,                   # tags (Postgres ARRAY)
        user_id                 # user_id
    )

# USER_ID: you need to set your user UUID
USER_ID = "the-user-id-of-the-created-user"

# Insert each transformed row
for idx, row in df.iterrows():
    title, content, tags, user_id = transform_row(row, USER_ID)
    cur.execute("""
        INSERT INTO public.prompts (
            title, content, tags, user_id
        ) VALUES (%s, %s, %s, %s)
    """, (title, content, tags, user_id))

conn.commit()
cur.close()
conn.close()

print("Import completed successfully 🚀")
```

By the way, the fact that Supabase really is an accessible Postgres, one that allows a direct connection from my local machine, is without a doubt a big advantage. SaaS providers built on top of a DB don't usually give you direct access, for protection / security reasons or as an explicit choice, but that's not the case here, and I really appreciate it.


### Domain setup
I buy the domain on godaddy.com, where I have other domains. I find *promptly.es* available, at a good price, so I go for it.

Setting up the domain with Vercel is quick and easy (you can basically configure it automatically from their dashboard).

## Summary
There's starting to be some interesting content (I browse the collection myself and find a few curious things). Status:
- [x] Sign up to create an account
- [x] Log in afterwards
- [x] Persist the prompt
- [x] Run a prompt
- [x] Copy a prompt to the clipboard
- [x] Catalog of public prompts
- [x] Importing prompts
- [x] Domain setup
- [ ] Share a prompt
- [ ] Prompt collections with tags
- [ ] Prompt settings (output language, tone, etc.)
