# ⚠️ Placeholder tracker — what still needs real content

The real-asset swap is **done**: on 2026-08-24 the original site at
`www.fly-sub.com` was archived into `reference/` and every generated
placeholder was replaced with the real thing — hero art, all 8 service
images, the 10 project videos (+ poster frames), all 26 client logos,
the full 85-item rental catalogue with photos, the 4 real blog posts
with their images, the real favicon/logo mark, the brand green
`#3bb086`, the site's typeface (Mozilla Text), and the verified
address / phone / socials / budget ranges.

Delete each line below once it's done — delete the whole file when it's
empty.

## Still to do

- [ ] `src/data/site.ts` — **Formspree endpoint (required before the
      contact form works!)**: create a free form at
      https://formspree.io, copy the endpoint URL, and paste it into
      `formEndpoint` (replacing `YOUR_FORM_ID`).

## Notes from the swap (nothing to do, just so you know)

- The original hero is a live particle animation; the rebuild uses the
  site's own key art (`og:image`) as the hero backdrop instead.
- Blog posts on the original site show only the year (2026); the exact
  `pubDate` days in `src/content/blog/*.md` are approximations.
- Work-video titles in `src/data/work.ts` are short descriptions of the
  footage — the original site shows the videos without captions.
- One client logo (an Arabic wordmark, `client-18.png`) couldn't be
  identified; its `name` in `src/data/clients.ts` says "Client logo" —
  fill in the real name if you know it.
- The original text (every page, verbatim) is archived in
  `reference/copy.md`; re-run `node scripts/capture-reference.mjs` and
  `npm run fetch-assets` to rebuild the heavy local archives
  (`reference/screenshots|html|original-assets`, kept out of git).
