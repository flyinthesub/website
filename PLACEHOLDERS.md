# ⚠️ Placeholder tracker — what still needs real content

The build environment could not reach `www.fly-sub.com` or
`framerusercontent.com` (network was blocked), so this site was built
with **generated placeholder assets** and some **assumed details**.
Everything that needs to be replaced or verified is listed here.
Delete each line once it's done — delete the whole file when it's empty.

## How to swap in the real assets (one-time job)

1. Get on a machine/environment that can reach `www.fly-sub.com` and
   `framerusercontent.com` (for Claude Code on the web: environment
   settings → network access → allow those domains, or allow all).
2. Run `node scripts/capture-reference.mjs` — archives the old site
   (screenshots, HTML, all text) into `reference/`.
3. Run `npm run fetch-assets` — downloads every original image/video
   into `reference/original-assets/` with a manifest.
4. Ask Claude Code to: "sort the downloaded assets from
   reference/original-assets into src/assets and public/videos using
   reference/assets-manifest.json and the reference screenshots, then
   update the image imports in src/data/*.ts and fix the copy against
   reference/copy.md".

## Images (all generated dark placeholders right now)

> Placeholder images are NOT stored in git — they're generated
> automatically before every `npm run dev` / `npm run build` (files that
> already exist are never overwritten). When you drop a real asset at
> one of these paths, also delete its line from the "Generated
> placeholder assets" section of `.gitignore` so it gets committed.

- [ ] `src/assets/images/hero/hero-bg.png` — real hero background
- [ ] `src/assets/images/services/*.png` — 8 real service photos
- [ ] `src/assets/posters/work-*.png` — real video poster frames
- [ ] `src/assets/images/clients/client-*.svg` — real client/partner logos
- [ ] `src/assets/images/rental/*.png` — real equipment photos
- [ ] `src/assets/images/blog/interactive-walls.png` — real blog cover
- [ ] `public/favicon.svg` — real logo mark (currently an "FS" monogram)

## Videos

- [ ] `public/videos/` is EMPTY — the "Our work" carousel currently
      shows poster images only. Download the real project videos
      (step 3 above), drop the .mp4 files here, and fill in the
      `video:` fields in `src/data/work.ts`.

## Text / details to verify (marked with TODO in the code)

- [ ] `src/data/site.ts` — street address, phone number, TikTok URL,
      budget dropdown ranges; verify Instagram URL (found via search:
      instagram.com/flyingsubmarinelb)
- [ ] `src/data/site.ts` — **Formspree endpoint (required before the
      contact form works!)**
- [ ] `src/data/services.ts` — service descriptions were written fresh;
      compare against the live site's wording (`reference/copy.md`)
- [ ] `src/data/work.ts`, `src/data/clients.ts`, `src/data/rental.ts` —
      item names/captions are invented stand-ins
- [ ] `src/content/blog/interactive-walls-floors-tunnels.md` — real post
      title, but the body text is placeholder writing
- [ ] "What we do" section copy — written fresh, compare with live site

## Design details to verify against the live site

- [ ] Accent color (currently signal green `#c6ff3d`) — `src/styles/global.css`
- [ ] Fonts (currently Space Grotesk / Inter / IBM Plex Mono, free
      Google-font equivalents) — swap in `src/layouts/BaseLayout.astro`
      + `src/styles/global.css` if the originals differ
- [ ] Section spacing/proportions vs `reference/screenshots/`
