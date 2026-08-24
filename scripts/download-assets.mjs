// =====================================================================
// REAL ASSET DOWNLOADER (run when network access to Framer is available)
// ---------------------------------------------------------------------
// Downloads every image/video the old Framer site uses from
// framerusercontent.com into reference/original-assets/, plus a
// manifest (reference/assets-manifest.json) mapping each source URL to
// its local file. From there, files get sorted into src/assets/ and
// public/videos/ to replace the generated placeholders — ask Claude
// Code to help with the sorting; PLACEHOLDERS.md is the checklist.
//
// Run with:  npm run fetch-assets
//
// NOTE: this needs the network to reach www.fly-sub.com and
// framerusercontent.com. If you see connection errors, the environment
// or machine you're on is blocking those domains.
// =====================================================================
import { mkdir, writeFile, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = new URL('..', import.meta.url).pathname;
const SITE = 'https://www.fly-sub.com';
const OUT_DIR = path.join(ROOT, 'reference/original-assets');
const MANIFEST = path.join(ROOT, 'reference/assets-manifest.json');

// Map content types to file extensions (Framer often serves AVIF/WebP
// regardless of what the URL's extension claims, so we trust the header).
const EXT_BY_TYPE = {
  'image/avif': '.avif',
  'image/webp': '.webp',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'font/woff2': '.woff2',
};

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (asset archiver)' } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.text();
}

// ---------------------------------------------------------------------
// 1. Gather page HTML: saved copies in reference/html/ if they exist
//    (created by scripts/capture-reference.mjs), otherwise fetch live.
// ---------------------------------------------------------------------
async function collectPageHtml() {
  const saved = [];
  try {
    const dir = path.join(ROOT, 'reference/html');
    for (const f of await readdir(dir)) {
      if (f.endsWith('.html')) saved.push(await readFile(path.join(dir, f), 'utf8'));
    }
  } catch {
    /* no saved copies — fall through to live fetch */
  }
  if (saved.length > 0) {
    console.log(`Using ${saved.length} saved page(s) from reference/html/`);
    return saved;
  }

  console.log('Fetching live pages…');
  const pages = ['/', '/rental', '/blog'];
  const htmls = [];
  for (const p of pages) htmls.push(await fetchText(SITE + p));

  // Discover individual blog posts linked from the blog index.
  const blogLinks = new Set(
    [...htmls[2].matchAll(/href="(\/blog\/[^"#?]+)"/g)].map((m) => m[1])
  );
  for (const link of blogLinks) {
    console.log(`  + blog post ${link}`);
    htmls.push(await fetchText(SITE + link));
  }
  return htmls;
}

// ---------------------------------------------------------------------
// 2. Extract every framerusercontent URL (they hide in <img src>,
//    srcset, inline styles, <source> tags and embedded JSON).
// ---------------------------------------------------------------------
function extractAssetUrls(htmls) {
  const urls = new Set();
  // framerusercontent.com hosts the Framer-managed media; ik.imagekit.io
  // hosts the rental-catalogue item photos.
  const re = /https:\/\/(?:framerusercontent\.com|ik\.imagekit\.io)\/[A-Za-z0-9/%._-]+/g;
  for (const html of htmls) {
    for (const m of html.matchAll(re)) {
      // Strip resize params like ?scale-down-to=1024 to get the original.
      urls.add(m[0].split('?')[0]);
    }
  }
  return [...urls];
}

// ---------------------------------------------------------------------
// 3. Download each asset, naming the file by its real content type.
// ---------------------------------------------------------------------
async function downloadAll(urls) {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = [];

  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: { accept: 'image/*,video/*,*/*' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const type = (res.headers.get('content-type') ?? '').split(';')[0];
      const ext = EXT_BY_TYPE[type] ?? path.extname(new URL(url).pathname) ?? '.bin';
      const hash = crypto.createHash('md5').update(url).digest('hex').slice(0, 8);
      const base = path.basename(new URL(url).pathname, path.extname(url)) || 'asset';
      const file = `${base}-${hash}${ext}`;
      await writeFile(path.join(OUT_DIR, file), buf);
      manifest.push({ url, file, type, bytes: buf.length });
      console.log(`✓ ${file}  (${(buf.length / 1024).toFixed(0)} KB, ${type})`);
      if (buf.length > 40 * 1024 * 1024) {
        console.warn(`  ⚠ ${file} is over 40 MB — consider re-encoding before committing.`);
      }
    } catch (err) {
      console.error(`✗ FAILED ${url}: ${err.message}`);
      manifest.push({ url, error: String(err.message) });
    }
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest written to ${path.relative(ROOT, MANIFEST)}`);
}

const htmls = await collectPageHtml();
const urls = extractAssetUrls(htmls);
console.log(`Found ${urls.length} unique framerusercontent assets.\n`);
await downloadAll(urls);
