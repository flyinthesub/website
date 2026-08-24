// =====================================================================
// REFERENCE CAPTURE (run when network access to fly-sub.com is available)
// ---------------------------------------------------------------------
// Archives the original Framer site into reference/ so the rebuild can
// be compared against it and asset URLs harvested from it:
//   reference/html/<page>.html          fully rendered page HTML
//   reference/screenshots/<page>-<w>.png  full-page shots at 375/768/1440
//   reference/copy.md                   all visible text, page by page
//
// Run with:  node scripts/capture-reference.mjs
// Then run:  npm run fetch-assets   (downloads the assets found in the HTML)
// =====================================================================
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { launchChromium } from './lib/browser.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const SITE = 'https://www.fly-sub.com';
const WIDTHS = [375, 768, 1440];

const browser = await launchChromium();
const page = await browser.newPage();

// Discover pages: the three main ones plus every blog post.
const pages = ['/', '/rental', '/blog'];
await page.goto(SITE + '/blog', { waitUntil: 'networkidle' });
// Framer renders relative ("./blog/x") or absolute hrefs — normalize all.
const postLinks = await page.$$eval('a[href*="blog/"]', (as) => [
  ...new Set(as.map((a) => new URL(a.href).pathname)),
]);
pages.push(...postLinks.filter((l) => l && l.startsWith('/blog/') && l !== '/blog'));

await mkdir(path.join(ROOT, 'reference/html'), { recursive: true });
await mkdir(path.join(ROOT, 'reference/screenshots'), { recursive: true });

let copyMd = '# Original site copy (extracted verbatim)\n';

for (const route of pages) {
  const slug = route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  console.log(`Capturing ${route} …`);

  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(SITE + route, { waitUntil: 'networkidle' });

    // Slow-scroll to the bottom so Framer's lazy-loaded images populate.
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += 400;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 120);
          else resolve(undefined);
        };
        step();
      });
    });
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    await page.screenshot({
      path: path.join(ROOT, `reference/screenshots/${slug}-${width}.png`),
      fullPage: true,
    });

    // Save rendered HTML and visible text once per page (desktop pass).
    if (width === 1440) {
      await writeFile(path.join(ROOT, `reference/html/${slug}.html`), await page.content());
      const text = await page.evaluate(() => document.body.innerText);
      copyMd += `\n\n---\n\n## ${route}\n\n\`\`\`\n${text}\n\`\`\`\n`;
    }
  }
}

await writeFile(path.join(ROOT, 'reference/copy.md'), copyMd);
await browser.close();
console.log('\nDone. See reference/ — now run: npm run fetch-assets');
