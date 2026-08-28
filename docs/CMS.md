# The CMS

The website's content lives in [Strapi](https://strapi.io). This document
covers running it, deploying it to Strapi Cloud, and the handful of things
you'll want to change later.

If you only want to **edit content**, you don't need this file — log in to
the Strapi admin and edit. This is for setting it up and changing its shape.

---

## How the two halves fit together

```
   Strapi (the CMS)                 Astro (the website)
   ────────────────                 ───────────────────
   You edit and press Publish
              │
              │  webhook
              ▼
        Netlify / Vercel  ──►  npm run build
                                     │
                                     │ reads every content type once,
                                     │ downloads and re-optimizes the images
                                     ▼
                                   dist/  ──►  live site
```

The important consequence: **the published website never calls Strapi.**
Everything, images included, is baked into `dist/` at build time. If Strapi
is down, slow, or out of quota, the live site doesn't notice. Content
changes appear a minute or two after you press Publish, once the rebuild
finishes.

The one exception is the contact form, which posts from the visitor's
browser directly to `POST /api/submissions`. That needs Strapi reachable at
the moment someone submits — see [CORS](#cors) below.

---

## Running it on your computer

```bash
npm install          # once, in this folder
npm run cms          # starts Strapi at http://localhost:1337
```

The first start takes a couple of minutes (it builds the admin panel) and
creates a local SQLite database at `cms/.tmp/data.db`. Because that database
starts empty, Strapi **seeds itself** from `cms/seed/` — all the services,
clients, work videos, the rental catalogue, the blog posts and every piece
of page copy. When it finishes, open http://localhost:1337/admin and create
your admin account.

Then, in a second terminal:

```bash
npm run dev          # the website at http://localhost:4321
```

Astro reads the CMS at start-up. After changing content in Strapi, restart
`npm run dev` to pull it again.

### Starting over

Delete `cms/.tmp/data.db` and start the CMS again — it re-seeds from
scratch. To reload the seed content over a database you want to keep:

```bash
npm run cms:seed     # stop `npm run cms` first — they share the database file
```

The seeder updates entries in place (matching on slug, title or name) and
skips media files already in the library, so running it twice is safe.

---

## Deploying to Strapi Cloud

1. Push this repository to GitHub (the whole thing — `cms/` included).
2. In [Strapi Cloud](https://cloud.strapi.io), create a project from that
   repository and set the **base directory** to `cms`.
3. Deploy. Strapi Cloud provisions Postgres and sets `DATABASE_*` for you;
   `cms/config/database.ts` already reads them.
4. The new database is empty, so the same seed runs on first boot and the
   project comes up with all the content in it.
5. Create your admin account at `https://your-project.strapiapp.com/admin`.

### Point the website at it

Set these on your host (Netlify: Site settings → Environment variables;
Vercel: Settings → Environment Variables):

| Variable | Value |
| --- | --- |
| `STRAPI_URL` | `https://your-project.strapiapp.com` |
| `PUBLIC_STRAPI_URL` | the same address |

`STRAPI_URL` is read during the build. `PUBLIC_STRAPI_URL` is compiled into
the page so the contact form can post to it.

### CORS

Strapi rejects browser requests from origins it doesn't know, which would
break the contact form. On Strapi Cloud, set:

```
CORS_ORIGINS=https://www.fly-sub.com,https://fly-sub.com
```

Include every address the site is served from — add the Netlify/Vercel
preview domain too if you use it. Locally it defaults to
`http://localhost:4321`.

### Rebuild when you publish

So that publishing puts content live:

1. On your host, create a **build hook** — Netlify: Site settings → Build &
   deploy → Build hooks; Vercel: Settings → Git → Deploy Hooks. Copy the URL.
2. In the Strapi admin: Settings → Webhooks → Create new webhook. Paste the
   URL, method `POST`, and tick the **Entry** events (publish, unpublish,
   update, delete) and the **Media** events.

Publishing now triggers a rebuild, and the change is live when it finishes.

---

## What's in the CMS

**Single types** — one record each, for things there is only one of:

| Type | What it holds |
| --- | --- |
| Global settings | Site name, tagline, phone, address, socials, nav links, footer text, budget dropdown options, the "about" stats, the social share image |
| Home page | Every word on the home page: hero, section headings, "what we do", "our work" intro, rental teaser, "about us", contact wording |
| Rental page | The `/rental` heading and its closing call to action |
| Blog index page | The `/blog` heading |
| 404 page | The "page not found" wording |

**Collections** — lists you add to and reorder:

| Type | What it holds |
| --- | --- |
| Service | The service cards on the home page |
| Work item | The videos in the work carousel (video + poster image) |
| Client | The logos in the scrolling marquee |
| Rental category | A section of the rental catalogue, with its equipment inside it |
| Blog post | Title, cover, category, tags, markdown body, related posts |
| Blog category | The category label a post carries |
| Contact submission | Messages sent through the contact form (read-only in practice) |

Collections that display in a fixed order (services, work items, clients,
rental categories) have an **Order** field — lowest number first.

### Draft and publish

Everything except contact submissions has Draft/Publish. **Only published
entries reach the website.** A draft is invisible to the build, so you can
work on a post over several days without it appearing.

---

## Common changes

### Add a blog post

Content Manager → Blog post → Create new entry. Fill in the title (the slug
fills itself in), the excerpt, a cover image, the publication date, a
category, any tags, and write the body in the markdown editor. Pick one or
two related posts if you like. Press **Publish**.

The post shows up on `/blog`, and the newest one also takes the home page
teaser slot.

To put an image inside the body: upload it in the Media Library, copy its
URL, and use `![description](that-url)`. The build downloads it and serves
it from the website's own host.

### Add a rental item

Content Manager → Rental category → open the category → add an entry to
**Items** with a name and a photo. To add a whole new category, create a
Rental category and give it an Order number.

### Change the wording of a section heading

Content Manager → Home page. Every section has a heading with an *eyebrow*
(the small green label) and a *title* (the big text).

### Add a field

1. Add it in the Strapi admin (Content-Type Builder). This writes the schema
   into `cms/src/api/…/content-types/…/schema.json` — commit that file.
2. Add it to the matching `schema` in `src/content.config.ts`. If it's a
   component, relation or image, add it to that collection's `populate` list
   too, or Strapi won't send it.
3. Use it in the component.

If you skip step 2 the build fails with a message naming the field — which
is the intended behaviour, not a bug.

---

## Where things live

| Path | What it is |
| --- | --- |
| `cms/src/api/` | One folder per content type; `schema.json` defines its fields |
| `cms/src/components/` | Reusable field groups (section heading, SEO, social link…) |
| `cms/src/index.ts` | Sets the public API permissions, and runs the seed on an empty database |
| `cms/src/seed/index.ts` | The seeding logic |
| `cms/seed/content.json` | The launch content, in plain readable JSON |
| `cms/seed/media/`, `cms/seed/videos/` | The images and videos the seed uploads |
| `cms/scripts/seed.mjs` | Forces a re-seed (`npm run cms:seed`) |
| `cms/scripts/export-seed.mjs` | One-time script that produced `content.json` from the old code-based content. Kept as a record of the migration; it no longer runs, because the files it read are gone |
| `src/lib/strapi.ts` | Talks to the Strapi API |
| `src/lib/strapi-loader.ts` | Plugs Strapi into Astro's content collections |
| `src/content.config.ts` | Declares each collection and the shape it must have |
| `src/lib/content.ts` | `getGlobal()`, `getHomePage()` and friends |
| `src/lib/media-cache.ts` | Copies videos and blog-body images into the built site |

---

## A note on API permissions

The Public role can **read** the site's content types and **create** contact
submissions — nothing else. That's set automatically on every boot by
`cms/src/index.ts`, so a fresh deploy needs no clicking.

Read access is public on purpose: every one of those records is already
published on a public website. Unpublished drafts are never served to the
public role, so work in progress stays private.

If you'd rather lock reads down anyway, remove the `find`/`findOne`
permissions from the Public role, create a read-only API token in
Settings → API Tokens, and set `STRAPI_TOKEN` on your host. The website
supports it already.
