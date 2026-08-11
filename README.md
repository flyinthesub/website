# Flying Submarine — website

The website of [Flying Submarine](https://www.fly-sub.com), rebuilt as a
fast, self-contained static site. No Framer, no subscriptions — just code
you own, in plain files you can edit.

Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com).

> **First time here?** The three things to know:
> 1. `npm run dev` shows the site on your computer.
> 2. Almost every word and image you'd want to change lives in `src/data/`
>    or `src/content/blog/` — not in code.
> 3. **Before launch** you must do the two items in the checklist below.

---

## ⚠️ Before-launch checklist

1. **Make the contact form work** (5 min): create a free form at
   [formspree.io](https://formspree.io), copy the endpoint URL it gives
   you, and paste it into `formEndpoint` in `src/data/site.ts`.
   (Hosting on Netlify? Netlify Forms works too — ask Claude Code to
   switch the form over.)
2. **Swap in the real images/videos** — the site currently shows
   generated placeholder images. `PLACEHOLDERS.md` is the complete
   checklist and explains the one-command swap (`npm run fetch-assets`).
3. Verify the details in `src/data/site.ts` — address, phone,
   Instagram/TikTok links (marked with `TODO`).

---

## Previewing the site on your computer

You need [Node.js](https://nodejs.org) installed (version 20 or newer).
Then, in a terminal, inside this project folder:

```bash
npm install     # first time only — downloads the tools (1–2 min)
npm run dev     # starts the preview
```

Open **http://localhost:4321** in your browser. The preview updates
instantly every time you save a file. Press `Ctrl+C` in the terminal to
stop it.

---

## Editing content (the everyday stuff)

| I want to change…               | Edit this file                          |
| ------------------------------- | --------------------------------------- |
| Phone, address, socials, stats  | `src/data/site.ts`                      |
| The 8 services                  | `src/data/services.ts`                  |
| Work carousel videos            | `src/data/work.ts`                      |
| Client/partner logos            | `src/data/clients.ts`                   |
| Rental equipment list           | `src/data/rental.ts`                    |
| Brand colors & fonts            | `src/styles/global.css` (top section)   |
| Hero headline                   | `src/components/home/Hero.astro`        |
| "What we do" / "About" text     | `src/components/home/WhatWeDo.astro` / `AboutStats.astro` |

Every file starts with a comment explaining exactly how to edit it.
Change the text between the quotes, save, and check the preview.

### Adding a blog post

Copy an existing file in `src/content/blog/`, rename it (the file name
becomes the web address), update the title/date/description at the top,
and write your article below in
[Markdown](https://www.markdownguide.org/basic-syntax/). The blog index
and the home-page teaser update automatically. Deleting the file removes
the post.

### Replacing an image

Drop the new file into the matching folder under `src/assets/images/`
and update the import path in the relevant `src/data/*.ts` file (or keep
the same file name and delete its line from `.gitignore` — see
`PLACEHOLDERS.md` for the full story). Images are automatically resized
and optimized at build time.

### Adding a work video

Put the `.mp4` into `public/videos/`, then set the `video:` field of a
card in `src/data/work.ts` to `'/videos/your-file.mp4'`.

**Not sure how to do something? Open this folder in Claude Code and ask —
the project was built to be edited that way.**

---

## Putting the site online

The site builds into plain files (`npm run build` → `dist/` folder) that
any static host serves. Recommended: **Netlify** (free tier is plenty).

### Netlify (recommended)

1. Sign up at [netlify.com](https://netlify.com) with your GitHub account.
2. "Add new site" → "Import an existing project" → pick this repository.
3. Netlify detects Astro automatically (build command `npm run build`,
   publish directory `dist`). Click **Deploy**.
4. You get a free test address like `flying-submarine.netlify.app`.
   Every push to GitHub redeploys automatically.
5. When you're happy: Netlify → Domain settings → add `fly-sub.com` and
   follow its DNS instructions. **Your Framer site stays live until this
   DNS step — and you can always point the domain back.**

### Vercel

Same flow at [vercel.com](https://vercel.com): import the repo, accept
the detected Astro settings, deploy.

### GitHub Pages

Works too, but needs a workflow file — ask Claude Code to "set up GitHub
Pages deployment" and it will add the file and walk you through enabling
Pages in the repo settings.

---

## Folder map

```
src/
  data/          ← ✏️ most editable text lives here
  content/blog/  ← ✏️ blog posts (one .md file each)
  assets/        ← images (auto-optimized at build)
  components/    ← the building blocks of each page
  layouts/       ← the shared page frame (head, header, footer)
  pages/         ← one file per page: index, rental, blog, 404
  styles/        ← global.css: colors, fonts, animations
public/
  videos/        ← work-carousel .mp4 files (served as-is)
scripts/         ← helper tools (placeholders, asset download, QA shots)
PLACEHOLDERS.md  ← ⚠ what still needs real content, and how to swap it
```

## Helper commands

```bash
npm run dev          # live preview while editing
npm run build        # produce the deployable site in dist/
npm run preview      # preview the built dist/ locally
npm run screenshots  # save phone/tablet/desktop screenshots of every page
npm run fetch-assets # download the original Framer assets (needs network
                     # access to framerusercontent.com — see PLACEHOLDERS.md)
```
