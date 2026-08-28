// =====================================================================
// SEED — load cms/seed/content.json into Strapi.
// ---------------------------------------------------------------------
// An empty database seeds itself on first boot, so you normally never
// need this. Run it when you want to force the seed over content that is
// already there — after editing cms/seed/content.json, or to put the CMS
// back to the launch content.
//
// It updates in place (matching entries by slug/title/name) rather than
// duplicating, and skips media files already in the library.
//
//   npm run cms:seed                        # local Strapi
//
// To seed a Strapi Cloud project instead, deploy it: an empty Cloud
// database runs the same seed on its first boot. See docs/CMS.md.
// =====================================================================
import path from 'node:path';
import { createRequire } from 'node:module';

const CMS_ROOT = path.resolve(import.meta.dirname, '..');
process.chdir(CMS_ROOT);

process.env.SEED_FORCE = 'true';
process.env.NODE_ENV ??= 'development';

// Strapi's ESM build re-exports a directory import that Node rejects, so
// load the CommonJS build — the same one the `strapi` CLI itself uses.
const require = createRequire(import.meta.url);
const { createStrapi, compileStrapi } = require('@strapi/strapi');

// Booting Strapi runs bootstrap(), which is where the seed lives.
const app = await createStrapi(await compileStrapi()).load();
await app.destroy();

console.log('\nSeed finished.');
process.exit(0);
