// =====================================================================
// QA SCREENSHOTS — see how the site looks at phone/tablet/desktop sizes
// without leaving the terminal.
// ---------------------------------------------------------------------
// Builds nothing itself: it serves the last `npm run build` output via
// `astro preview`, then saves full-page screenshots of every page at
// 375 / 768 / 1440 px widths into screenshots/ (git-ignored).
//
// Run with:  npm run build && npm run screenshots
// =====================================================================
import { spawn, spawnSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { launchChromium } from './lib/browser.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = path.join(ROOT, 'screenshots');
const WIDTHS = [375, 768, 1440];

// Pages to shoot. Add new pages here as the site grows.
const PAGES = [
  '/',
  '/rental',
  '/blog',
  '/blog/interactive-walls-floors-tunnels',
  '/blog/projection-mapping-for-events',
  '/blog/holograms-for-events',
  '/blog/ar-mirrors-for-events',
];

// ---------------------------------------------------------------------
// 1. Start `astro preview` and wait until it answers.
// Astro's preview keeps running in the background between runs, which
// would serve OUTDATED files after a rebuild — so stop any old one first.
// ---------------------------------------------------------------------
spawnSync('npx', ['astro', 'preview', 'stop'], { cwd: ROOT, stdio: 'ignore' });

const preview = spawn('npx', ['astro', 'preview', '--port', '4321'], {
  cwd: ROOT,
  stdio: 'ignore',
});

const BASE = 'http://localhost:4321';
let up = false;
for (let i = 0; i < 40 && !up; i++) {
  try {
    await fetch(BASE + '/');
    up = true;
  } catch {
    await new Promise((r) => setTimeout(r, 250));
  }
}
if (!up) {
  preview.kill();
  console.error('astro preview did not start — did you run `npm run build` first?');
  process.exit(1);
}

// ---------------------------------------------------------------------
// 2. Screenshot every page at every width.
// ---------------------------------------------------------------------
await mkdir(OUT, { recursive: true });
const browser = await launchChromium();
const page = await browser.newPage();

for (const route of PAGES) {
  const slug = route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const res = await page.goto(BASE + route, { waitUntil: 'networkidle' });
    if (!res || !res.ok()) {
      console.warn(`⚠ skipping ${route} (${res ? res.status() : 'no response'})`);
      continue;
    }
    // Reveal everything and scroll through the page so lazy-loaded
    // images are fetched before the screenshot is taken.
    await page.evaluate(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    // Lazy images only load once they intersect the viewport — which a
    // fast programmatic scroll (or a marquee that slides them in) can
    // miss entirely. Force them all eager, then wait for every image.
    await page.evaluate(() => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
        if (!img.complete) img.src = img.src; // re-kick the request
      });
    });
    await page
      .waitForFunction(
        () => [...document.images].every((img) => img.complete && img.naturalWidth > 0),
        { timeout: 20000 }
      )
      .catch(() => console.warn(`⚠ some images never loaded on ${route}`));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
    const file = path.join(OUT, `${slug}-${width}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`✓ ${path.relative(ROOT, file)}`);
  }
}

await browser.close();
preview.kill();
spawnSync('npx', ['astro', 'preview', 'stop'], { cwd: ROOT, stdio: 'ignore' });
console.log(`\nDone — open the screenshots/ folder to review.`);
