// =====================================================================
// PLACEHOLDER IMAGE GENERATOR
// ---------------------------------------------------------------------
// The real images/videos live on framerusercontent.com, which was not
// reachable from the build environment when this project was created.
// This script generates good-looking dark placeholder images in the
// exact locations the real assets will later occupy, so the site can be
// built and reviewed now and "re-skinned" with real assets later.
//
// Run with:        npm run placeholders
// Replace later:   npm run fetch-assets   (see scripts/download-assets.mjs)
// Tracked in:      PLACEHOLDERS.md
// =====================================================================
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;

// ---------------------------------------------------------------------
// Every placeholder image the site needs: destination, size, label.
// ---------------------------------------------------------------------
const IMAGES = [
  { out: 'src/assets/images/hero/hero-bg.png', w: 2400, h: 1350, label: 'HERO BACKGROUND' },

  { out: 'src/assets/images/services/projection-mapping.png', w: 1200, h: 900, label: 'PROJECTION MAPPING' },
  { out: 'src/assets/images/services/vr-ar.png', w: 1200, h: 900, label: 'VR / AR' },
  { out: 'src/assets/images/services/holograms.png', w: 1200, h: 900, label: 'HOLOGRAMS' },
  { out: 'src/assets/images/services/laser-shows.png', w: 1200, h: 900, label: 'LASER SHOWS' },
  { out: 'src/assets/images/services/robotics.png', w: 1200, h: 900, label: 'ROBOTICS' },
  { out: 'src/assets/images/services/3d-printing.png', w: 1200, h: 900, label: '3D PRINTING' },
  { out: 'src/assets/images/services/laser-cutting.png', w: 1200, h: 900, label: 'LASER CUTTING' },
  { out: 'src/assets/images/services/face-tracking.png', w: 1200, h: 900, label: 'FACE TRACKING' },

  { out: 'src/assets/posters/work-01.png', w: 1280, h: 720, label: 'PROJECT VIDEO 01' },
  { out: 'src/assets/posters/work-02.png', w: 1280, h: 720, label: 'PROJECT VIDEO 02' },
  { out: 'src/assets/posters/work-03.png', w: 1280, h: 720, label: 'PROJECT VIDEO 03' },
  { out: 'src/assets/posters/work-04.png', w: 1280, h: 720, label: 'PROJECT VIDEO 04' },
  { out: 'src/assets/posters/work-05.png', w: 1280, h: 720, label: 'PROJECT VIDEO 05' },
  { out: 'src/assets/posters/work-06.png', w: 1280, h: 720, label: 'PROJECT VIDEO 06' },

  { out: 'src/assets/images/rental/projectors.png', w: 1200, h: 900, label: 'PROJECTORS' },
  { out: 'src/assets/images/rental/screens.png', w: 1200, h: 900, label: 'SCREENS' },
  { out: 'src/assets/images/rental/monitors.png', w: 1200, h: 900, label: 'MONITORS' },
  { out: 'src/assets/images/rental/touchscreens.png', w: 1200, h: 900, label: 'TOUCHSCREENS' },
  { out: 'src/assets/images/rental/webcams.png', w: 1200, h: 900, label: 'WEBCAMS' },

  { out: 'src/assets/images/rental/rental-teaser.png', w: 1600, h: 1000, label: 'RENTAL EQUIPMENT' },
  { out: 'src/assets/images/blog/interactive-walls.png', w: 1600, h: 900, label: 'BLOG COVER' },
];

// Ten grayscale wordmark "logos" for the Clients & Partners marquee.
// Rendered to PNG (not left as SVG) so they don't depend on the
// viewer's installed fonts.
const CLIENT_LOGOS = Array.from({ length: 10 }, (_, i) => ({
  out: `src/assets/images/clients/client-${String(i + 1).padStart(2, '0')}.png`,
  name: `CLIENT ${String(i + 1).padStart(2, '0')}`,
}));

// ---------------------------------------------------------------------
// SVG template: dark gradient, faint grid, corner digits, center label.
// ---------------------------------------------------------------------
function placeholderSvg(w, h, label) {
  const grid = 60;
  const digits = () =>
    Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
  return `
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#131316"/>
      <stop offset="0.55" stop-color="#0a0a0b"/>
      <stop offset="1" stop-color="#101a08"/>
    </linearGradient>
    <pattern id="grid" width="${grid}" height="${grid}" patternUnits="userSpaceOnUse">
      <path d="M ${grid} 0 L 0 0 0 ${grid}" fill="none" stroke="#26262b" stroke-width="1" opacity="0.35"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#grid)"/>
  <circle cx="${w * 0.82}" cy="${h * 0.2}" r="${Math.min(w, h) * 0.35}" fill="#c6ff3d" opacity="0.05"/>
  <text x="40" y="60" font-family="monospace" font-size="${Math.round(h * 0.025)}" fill="#c6ff3d" opacity="0.65">${digits()}</text>
  <text x="${w - 40}" y="${h - 40}" text-anchor="end" font-family="monospace" font-size="${Math.round(h * 0.025)}" fill="#a3a3ab" opacity="0.5">${digits()}</text>
  <text x="50%" y="48%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="${Math.round(h * 0.075)}" letter-spacing="6" fill="#f7f7f5" opacity="0.9">${label}</text>
  <text x="50%" y="56%" text-anchor="middle" font-family="monospace" font-size="${Math.round(h * 0.03)}" fill="#a3a3ab" opacity="0.7">PLACEHOLDER — replace with real image</text>
</svg>`;
}

function clientLogoSvg(name) {
  return `<svg width="360" height="120" viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">
  <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="34"
        letter-spacing="8" fill="#a3a3ab">${name}</text>
</svg>
`;
}

// ---------------------------------------------------------------------
// Generate everything.
// ---------------------------------------------------------------------
// Files that already exist are NEVER overwritten — so once you replace
// a placeholder with the real asset (same path), this script leaves it
// alone even though it runs before every build.
for (const img of IMAGES) {
  const dest = path.join(ROOT, img.out);
  if (existsSync(dest)) {
    console.log(`· ${img.out} exists — skipping`);
    continue;
  }
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(Buffer.from(placeholderSvg(img.w, img.h, img.label)))
    .png({ compressionLevel: 9, palette: true })
    .toFile(dest);
  console.log(`✓ ${img.out}`);
}

for (const logo of CLIENT_LOGOS) {
  const dest = path.join(ROOT, logo.out);
  if (existsSync(dest)) {
    console.log(`· ${logo.out} exists — skipping`);
    continue;
  }
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(Buffer.from(clientLogoSvg(logo.name)))
    .png({ compressionLevel: 9 })
    .toFile(dest);
  console.log(`✓ ${logo.out}`);
}

console.log('\nDone. See PLACEHOLDERS.md for the swap-to-real-assets checklist.');
