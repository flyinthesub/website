import type { Core } from '@strapi/strapi';
import { seed } from './seed';

/**
 * Content types the website reads at build time. The Public role is given
 * `find` + `findOne` on each of these so the Astro build needs no API token.
 *
 * This is deliberate: every one of these records is already published on a
 * public marketing website. Strapi never serves *unpublished* entries to the
 * Public role, so drafts stay private either way.
 */
const PUBLIC_READ = [
  'global',
  'home-page',
  'rental-page',
  'blog-page',
  'not-found-page',
  'service',
  'work-item',
  'client',
  'rental-category',
  'blog-category',
  'post',
];

/** Actions the Public role is allowed on each readable type. */
const READ_ACTIONS = ['find', 'findOne'];

/** The contact form creates these from the browser — nothing else. */
const PUBLIC_WRITE: Array<[string, string]> = [['submission', 'create']];

async function grantPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) {
    strapi.log.warn('No public role found — skipping permission setup.');
    return;
  }

  const wanted = [
    ...PUBLIC_READ.flatMap((type) => READ_ACTIONS.map((action) => `api::${type}.${type}.${action}`)),
    ...PUBLIC_WRITE.map(([type, action]) => `api::${type}.${type}.${action}`),
  ];

  for (const action of wanted) {
    const existing = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } });

    if (existing) {
      if (!existing.enabled) {
        await strapi
          .query('plugin::users-permissions.permission')
          .update({ where: { id: existing.id }, data: { enabled: true } });
      }
      continue;
    }

    await strapi
      .query('plugin::users-permissions.permission')
      .create({ data: { action, enabled: true, role: publicRole.id } });
  }

  strapi.log.info(`Public API permissions ensured for ${wanted.length} actions.`);
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicPermissions(strapi);

    // Populates an empty database from cms/seed/, which is what makes a
    // fresh Strapi Cloud deploy come up with the site's content already in
    // it. SEED_FORCE=true re-runs it over existing content (see `npm run seed`).
    if (process.env.SEED_ON_BOOT !== 'false') {
      await seed(strapi, { force: process.env.SEED_FORCE === 'true' });
    }
  },
};
