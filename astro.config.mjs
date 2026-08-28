// =====================================================================
// ASTRO CONFIGURATION
// You should rarely need to touch this file. The one thing you might
// want to change is `site` below if your final domain is different.
//
// The address of the CMS is NOT set here — it lives in .env as
// STRAPI_URL. See .env.example.
// =====================================================================
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// The CMS address, so images stored in Strapi can be optimized at build time.
const { STRAPI_URL = 'http://localhost:1337' } = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), '');

export default defineConfig({
  // Used to build absolute URLs in the sitemap and social-share tags.
  site: 'https://www.fly-sub.com',

  // Generates /sitemap-index.xml automatically on every build.
  integrations: [sitemap()],

  // Images live in the Strapi media library. Authorising the CMS host here
  // lets <Image /> download and re-optimize them during `npm run build`, so
  // the finished site serves its own copies and never calls Strapi again.
  image: {
    domains: [new URL(STRAPI_URL).hostname],
    remotePatterns: [
      // Strapi Cloud serves media from its own CDN subdomain.
      { protocol: 'https', hostname: '**.media.strapiapp.com' },
      { protocol: 'https', hostname: '**.strapiapp.com' },
    ],
  },

  // Tailwind CSS v4 plugs in here. Its theme (colors, fonts) is NOT in
  // this file — it lives in src/styles/global.css.
  vite: {
    plugins: [tailwindcss()],
  },
});
