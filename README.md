# Flying Submarine — website

The website of [Flying Submarine](https://www.fly-sub.com): a fast static
site built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com),
with all of its content in [Strapi](https://strapi.io).

> **First time here?** The three things to know:
> 1. **Content is edited in Strapi**, not in these files — every word,
>    image, video, service, client logo, rental item and blog post.
> 2. The published site is still plain static files. It reads Strapi once
>    at build time and bakes everything in, so the live site keeps working
>    even if the CMS is down.
> 3. `npm run cms` starts the CMS, `npm run dev` starts the website.

---

## Two apps in one repository

| Folder | What it is | Runs at |
| --- | --- | --- |
| `/` (this folder) | The website — Astro + Tailwind | http://localhost:4321 |
| `cms/` | The CMS — Strapi 5 | http://localhost:1337 |

**[docs/CMS.md](docs/CMS.md) is the guide to the CMS**: how it's structured,
how to deploy it to Strapi Cloud, and how to add a field.

---

## Previewing on your computer

You need [Node.js](https://nodejs.org) 20 or newer. Then, in two terminals:

```bash
npm install     # first time only — downloads the tools (1–2 min)

npm run cms     # terminal 1: the CMS  (first start takes a few minutes)
npm run dev     # terminal 2: the website
```

Open **http://localhost:4321** for the site and
**http://localhost:1337/admin** for the CMS.

The very first `npm run cms` creates an empty database and fills it with
the site's content automatically, then asks you to create an admin account.

Astro reads the CMS when it starts, so after changing content in Strapi,
restart `npm run dev` to see it.

---

## Editing content

All of it happens in the Strapi admin. Nothing on this list needs a
developer or a deployment — press Publish and the site rebuilds itself.

| I want to change… | In the CMS, go to… |
| --- | --- |
| Phone, address, socials, the nav menu, footer text | Global settings |
| The "about us" numbers (230+, 20+, 74) | Global settings → Stats |
| Budget options in the contact form | Global settings → Budget options |
| The hero headline, or any section heading | Home page |
| "What we do" / "About us" text | Home page |
| The service cards | Service |
| Work carousel videos | Work item |
| Client / partner logos | Client |
| Rental equipment | Rental category |
| Blog posts, categories and tags | Blog post |
| Read messages from the contact form | Contact submission |
| The social-share image | Global settings → Og image |

Only two things still live in code, because they're design rather than
content: **brand colours and fonts** (`src/styles/global.css`, at the top)
and the page layouts themselves (`src/components/`, `src/pages/`).

**Not sure how to do something? Open this folder in Claude Code and ask —
the project was built to be edited that way.**

---

## Putting the site online

Two pieces have to be deployed: the CMS and the website.

### 1. The CMS → Strapi Cloud

Create a project at [cloud.strapi.io](https://cloud.strapi.io) from this
repository with the base directory set to `cms`. Full walkthrough, including
the environment variables and the publish webhook, is in
**[docs/CMS.md](docs/CMS.md#deploying-to-strapi-cloud)**.

### 2. The website → Netlify (recommended)

1. Sign up at [netlify.com](https://netlify.com) with your GitHub account.
2. "Add new site" → "Import an existing project" → pick this repository.
3. Netlify detects Astro automatically (build command `npm run build`,
   publish directory `dist`).
4. Add two environment variables before deploying — `STRAPI_URL` and
   `PUBLIC_STRAPI_URL`, both set to your Strapi Cloud address.
5. Deploy. You get a free test address like `flying-submarine.netlify.app`.
6. When you're happy: Netlify → Domain settings → add `fly-sub.com` and
   follow its DNS instructions.

Vercel works the same way. Whichever you pick, add the build hook to Strapi
so that publishing content triggers a rebuild — see
[docs/CMS.md](docs/CMS.md#rebuild-when-you-publish).

---

## Folder map

```
src/
  content.config.ts  ← which content types the site reads from the CMS
  lib/               ← the code that talks to Strapi
  components/        ← the building blocks of each page
  layouts/           ← the shared page frame (head, header, footer)
  pages/             ← one file per page: index, rental, blog, 404
  styles/            ← global.css: colors, fonts, animations
public/              ← favicon, and a build cache of CMS videos/images
cms/                 ← the Strapi app (see docs/CMS.md)
  seed/              ← the site's launch content, as JSON + media files
docs/CMS.md          ← the CMS guide
scripts/             ← helper tools (reference capture, QA screenshots)
reference/           ← archive of the original Framer site (copy.md + manifest)
```

## Helper commands

```bash
npm run dev          # live preview of the website while editing
npm run cms          # start the CMS
npm run build        # produce the deployable site in dist/
npm run preview      # preview the built dist/ locally
npm run screenshots  # save phone/tablet/desktop screenshots of every page
npm run cms:seed     # reload the CMS with the content in cms/seed/
```
