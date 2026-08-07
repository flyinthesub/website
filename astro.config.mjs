// =====================================================================
// ASTRO CONFIGURATION
// You should rarely need to touch this file. The one thing you might
// want to change is `site` below if your final domain is different.
// =====================================================================
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Used to build absolute URLs in the sitemap and social-share tags.
  site: 'https://www.fly-sub.com',

  // Generates /sitemap-index.xml automatically on every build.
  integrations: [sitemap()],

  // Tailwind CSS v4 plugs in here. Its theme (colors, fonts) is NOT in
  // this file — it lives in src/styles/global.css.
  vite: {
    plugins: [tailwindcss()],
  },
});
