/**
 * Middleware stack.
 *
 * The only change from the Strapi default is CORS: the website posts the
 * contact form straight to `POST /api/submissions` from the visitor's
 * browser, so the site's own origins have to be allowed — and nothing else.
 * Set CORS_ORIGINS in the environment to a comma-separated list, e.g.
 *   CORS_ORIGINS=https://www.fly-sub.com,https://fly-sub.com
 */
import type { Core } from '@strapi/strapi';

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: (process.env.CORS_ORIGINS ?? 'http://localhost:4321,http://localhost:4322')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
