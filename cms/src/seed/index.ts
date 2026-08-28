/**
 * SEED — loads cms/seed/content.json (and the media beside it) into Strapi.
 *
 * It runs from `bootstrap()` on a database that has no content yet, which is
 * what makes a fresh Strapi Cloud deploy come up already populated. Run it
 * again at any time with `npm run seed`.
 *
 * It is idempotent: media is matched by file name and entries by their
 * natural key (slug, or name/title), so a second run updates in place rather
 * than duplicating. That property is what lets it double as a "reset the CMS
 * back to the launch content" tool.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

type MediaRef = string; // path inside cms/seed/, e.g. 'media/images/hero/hero-bg.jpg'

interface SeedContent {
  global: Record<string, any>;
  services: Array<{ title: string; description: string; image: MediaRef; order: number }>;
  clients: Array<{ name: string; logo: MediaRef; order: number }>;
  workItems: Array<{ title: string; video: MediaRef | null; poster: MediaRef; order: number }>;
  rentalCategories: Array<{
    name: string;
    slug: string;
    order: number;
    items: Array<{ name: string; image: MediaRef }>;
  }>;
  blogCategories: Array<{ name: string; slug: string }>;
  posts: Array<{
    slug: string;
    title: string;
    excerpt: string;
    publishedDate: string;
    cover: MediaRef;
    coverAlt: string;
    category: string;
    tags: string[];
    relatedPosts: string[];
    inlineImages: MediaRef[];
    body: string;
  }>;
  homePage: Record<string, any>;
  rentalPage: Record<string, any>;
  blogPage: Record<string, any>;
  notFoundPage: Record<string, any>;
}

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
};

/**
 * Media library folder for a seed path, so 156 files arrive sorted instead of
 * in one flat heap.
 */
function folderFor(ref: MediaRef): string {
  if (ref.startsWith('videos/')) return 'Work videos';
  if (ref.startsWith('media/posters/')) return 'Work posters';
  const match = ref.match(/^media\/images\/([^/]+)\//);
  const group = match?.[1] ?? 'other';
  return group.charAt(0).toUpperCase() + group.slice(1);
}

/**
 * Display name for a seed path. Basenames alone collide (3d-printing.jpg
 * exists under both services/ and rental/items/), so the folders are folded
 * into the name.
 */
function mediaName(ref: MediaRef): string {
  return ref.replace(/^media\/images\//, '').replace(/^media\//, '').replace(/\//g, '-');
}

export async function seed(strapi: Core.Strapi, { force = false } = {}) {
  const seedDir = path.join(strapi.dirs.app.root, 'seed');
  const contentFile = path.join(seedDir, 'content.json');

  if (!fs.existsSync(contentFile)) {
    strapi.log.warn(`No seed file at ${contentFile} — skipping seed.`);
    return;
  }

  const alreadySeeded = (await strapi.documents('api::service.service').count({})) > 0;
  if (alreadySeeded && !force) {
    strapi.log.info('Content already present — skipping seed. (Use `npm run seed` to force.)');
    return;
  }

  const content: SeedContent = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
  strapi.log.info(force ? 'Seeding content (forced)…' : 'Empty database — seeding content…');

  // -------------------------------------------------------------------
  // Media
  // -------------------------------------------------------------------
  const folderIds = new Map<string, number>();

  async function ensureFolder(name: string): Promise<number> {
    if (folderIds.has(name)) return folderIds.get(name)!;

    const existing = await strapi.db
      .query('plugin::upload.folder')
      .findOne({ where: { name, parent: null } });

    const folder =
      existing ??
      (await strapi.plugin('upload').service('folder').create({ name, parent: null }));

    folderIds.set(name, folder.id);
    return folder.id;
  }

  const uploaded = new Map<MediaRef, any>();

  async function uploadMedia(ref: MediaRef, alternativeText = ''): Promise<any> {
    if (uploaded.has(ref)) return uploaded.get(ref);

    const name = mediaName(ref);
    const existing = await strapi.db.query('plugin::upload.file').findOne({ where: { name } });
    if (existing) {
      uploaded.set(ref, existing);
      return existing;
    }

    const filepath = path.join(seedDir, ref);
    if (!fs.existsSync(filepath)) {
      throw new Error(`Seed media missing: ${ref}`);
    }

    const ext = path.extname(ref).toLowerCase();
    const [file] = await strapi
      .plugin('upload')
      .service('upload')
      .upload({
        data: { fileInfo: { name, alternativeText, folder: await ensureFolder(folderFor(ref)) } },
        files: {
          filepath,
          originalFilename: name,
          mimetype: MIME_BY_EXT[ext] ?? 'application/octet-stream',
          size: fs.statSync(filepath).size,
        },
      });

    uploaded.set(ref, file);
    return file;
  }

  // -------------------------------------------------------------------
  // Entries
  // -------------------------------------------------------------------
  /** Create or update a collection entry, matched on one natural key. */
  async function upsert(uid: any, key: string, data: Record<string, any>) {
    const existing = await strapi.documents(uid).findFirst({
      filters: { [key]: data[key] },
      status: 'draft',
    });

    if (existing) {
      return strapi
        .documents(uid)
        .update({ documentId: existing.documentId, data, status: 'published' });
    }
    return strapi.documents(uid).create({ data, status: 'published' });
  }

  /** Create or update the one entry of a single type. */
  async function upsertSingle(uid: any, data: Record<string, any>) {
    const existing = await strapi.documents(uid).findFirst({ status: 'draft' });
    if (existing) {
      return strapi
        .documents(uid)
        .update({ documentId: existing.documentId, data, status: 'published' });
    }
    return strapi.documents(uid).create({ data, status: 'published' });
  }

  // ---- Global settings ------------------------------------------------
  await upsertSingle('api::global.global', {
    ...content.global,
    ogImage: content.global.ogImage
      ? (await uploadMedia(content.global.ogImage, content.global.siteName)).id
      : null,
  });

  // ---- Services -------------------------------------------------------
  for (const service of content.services) {
    await upsert('api::service.service', 'title', {
      ...service,
      image: (await uploadMedia(service.image, service.title)).id,
    });
  }

  // ---- Clients --------------------------------------------------------
  for (const client of content.clients) {
    await upsert('api::client.client', 'order', {
      ...client,
      logo: (await uploadMedia(client.logo, client.name)).id,
    });
  }

  // ---- Work items -----------------------------------------------------
  for (const item of content.workItems) {
    await upsert('api::work-item.work-item', 'order', {
      ...item,
      poster: (await uploadMedia(item.poster, item.title)).id,
      video: item.video ? (await uploadMedia(item.video, item.title)).id : null,
    });
  }

  // ---- Rental catalogue -----------------------------------------------
  for (const category of content.rentalCategories) {
    const items = [];
    for (const item of category.items) {
      items.push({ name: item.name, image: (await uploadMedia(item.image, item.name)).id });
    }
    await upsert('api::rental-category.rental-category', 'slug', { ...category, items });
  }

  // ---- Blog categories -------------------------------------------------
  const categoryIds = new Map<string, string>();
  for (const category of content.blogCategories) {
    const created = await upsert('api::blog-category.blog-category', 'slug', category);
    categoryIds.set(category.name, created.documentId);
  }

  // ---- Posts (pass 1: content) ----------------------------------------
  const postIds = new Map<string, string>();
  for (const post of content.posts) {
    // Inline images live in the markdown as @@media:<seed path>@@ tokens;
    // swap each for the media-library URL of the file just uploaded.
    let body = post.body;
    for (const ref of post.inlineImages) {
      const file = await uploadMedia(ref);
      body = body.split(`@@media:${ref}@@`).join(file.url);
    }

    const created = await upsert('api::post.post', 'slug', {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      publishedDate: post.publishedDate,
      coverAlt: post.coverAlt,
      cover: (await uploadMedia(post.cover, post.coverAlt)).id,
      category: categoryIds.get(post.category),
      tags: post.tags.map((label) => ({ label })),
      body,
    });

    postIds.set(post.slug, created.documentId);
  }

  // ---- Posts (pass 2: cross-links) ------------------------------------
  // Separate pass because a post can reference one that did not exist yet.
  for (const post of content.posts) {
    const related = post.relatedPosts
      .map((slug) => postIds.get(slug))
      .filter((id): id is string => Boolean(id));

    if (related.length === 0) continue;

    await strapi.documents('api::post.post').update({
      documentId: postIds.get(post.slug)!,
      data: { relatedPosts: related },
      status: 'published',
    });
  }

  // ---- Page copy ------------------------------------------------------
  await upsertSingle('api::home-page.home-page', {
    ...content.homePage,
    heroBackground: (await uploadMedia(content.homePage.heroBackground)).id,
    rentalTeaserImage: (
      await uploadMedia(content.homePage.rentalTeaserImage, content.homePage.rentalTeaserImageAlt)
    ).id,
  });
  await upsertSingle('api::rental-page.rental-page', content.rentalPage);
  await upsertSingle('api::blog-page.blog-page', content.blogPage);
  await upsertSingle('api::not-found-page.not-found-page', content.notFoundPage);

  strapi.log.info(
    `Seed complete: ${content.services.length} services · ${content.clients.length} clients · ` +
      `${content.workItems.length} work items · ${content.rentalCategories.length} rental ` +
      `categories · ${content.posts.length} posts · 5 singletons · ${uploaded.size} media files.`
  );
}
