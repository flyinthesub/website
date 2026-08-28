// =====================================================================
// CONTENT COLLECTIONS — the bridge between Strapi and the pages.
// ---------------------------------------------------------------------
// Each block below says: which Strapi content type to read, what to pull
// in with it (`populate`), how to order it, and what shape the result has
// to be (`schema`). If a required field is missing or empty in the CMS the
// build stops here with a message naming it, rather than shipping a
// half-empty page.
//
// TO ADD A FIELD: add it in the Strapi admin, add it to the matching
// schema below, then use it in the component.
// =====================================================================
import { defineCollection, z } from 'astro:content';
import { strapiCollection, strapiSingle } from './lib/strapi-loader';
import { STRAPI_URL } from './lib/strapi';
import { cacheMedia } from './lib/media-cache';

// ---------------------------------------------------------------------
// Shared field shapes
// ---------------------------------------------------------------------
const media = z.object({
  url: z.string(),
  width: z.number().nullish(),
  height: z.number().nullish(),
  alternativeText: z.string().nullish(),
});

/** The eyebrow + title pair used at the top of every section. */
const heading = z.object({ eyebrow: z.string(), title: z.string() });

const seo = z
  .object({
    metaTitle: z.string().nullish(),
    metaDescription: z.string().nullish(),
    ogImage: media.nullish(),
  })
  .nullish();

const withOgImage = { populate: ['ogImage'] };

// ---------------------------------------------------------------------
// Collections
// ---------------------------------------------------------------------
const services = defineCollection({
  loader: strapiCollection({ endpoint: 'services', populate: ['image'], sort: 'order:asc' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: media,
    order: z.number(),
  }),
});

const clients = defineCollection({
  loader: strapiCollection({ endpoint: 'clients', populate: ['logo'], sort: 'order:asc' }),
  schema: z.object({
    name: z.string(),
    logo: media,
    websiteUrl: z.string().nullish(),
    order: z.number(),
  }),
});

const workItems = defineCollection({
  loader: strapiCollection({
    endpoint: 'work-items',
    populate: ['poster', 'video'],
    sort: 'order:asc',
    // Videos are copied into public/videos/ so the built site serves them
    // itself — Astro has no video equivalent of <Image />.
    transform: async (entry) => ({
      ...entry,
      video: entry.video?.url
        ? await cacheMedia(
            entry.video.url.startsWith('http') ? entry.video.url : STRAPI_URL + entry.video.url,
            'videos'
          )
        : null,
    }),
  }),
  schema: z.object({
    title: z.string(),
    video: z.string().nullable(),
    poster: media,
    order: z.number(),
  }),
});

const rentalCategories = defineCollection({
  loader: strapiCollection({
    endpoint: 'rental-categories',
    populate: { items: { populate: ['image'] } },
    sort: 'order:asc',
  }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    order: z.number(),
    items: z.array(z.object({ name: z.string(), image: media })),
  }),
});

const blogCategories = defineCollection({
  loader: strapiCollection({ endpoint: 'blog-categories', sort: 'name:asc' }),
  schema: z.object({ name: z.string(), slug: z.string() }),
});

const posts = defineCollection({
  loader: strapiCollection({
    endpoint: 'posts',
    populate: {
      cover: true,
      category: true,
      tags: true,
      seo: withOgImage,
      relatedPosts: { populate: ['cover'] },
    },
    sort: 'publishedDate:desc',
    // Images placed inside the post body point at Strapi; copy them into
    // public/blog-media/ and repoint the markdown at the local file.
    transform: async (entry) => ({ ...entry, body: await localiseBodyImages(entry.body) }),
    body: (entry) => entry.body,
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    excerpt: z.string().nullish(),
    cover: media,
    coverAlt: z.string().nullish(),
    publishedDate: z.coerce.date(),
    category: z.object({ name: z.string(), slug: z.string() }).nullish(),
    tags: z.array(z.object({ label: z.string() })).default([]),
    relatedPosts: z
      .array(z.object({ slug: z.string(), title: z.string(), cover: media.nullish() }))
      .default([]),
    body: z.string(),
    seo,
  }),
});

/** Rewrites every ![alt](strapi-url) in a post body to a locally cached copy. */
async function localiseBodyImages(body: string): Promise<string> {
  const matches = [...body.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)];
  let result = body;

  for (const [, url] of matches) {
    if (url.startsWith('/blog-media/')) continue;
    const absolute = url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
    result = result.split(url).join(await cacheMedia(absolute, 'blog-media'));
  }

  return result;
}

// ---------------------------------------------------------------------
// Single types — one entry each, always under the id 'default'.
// Read them through the helpers in src/lib/content.ts.
// ---------------------------------------------------------------------
const global = defineCollection({
  loader: strapiSingle({
    endpoint: 'global',
    populate: [
      'logo',
      'ogImage',
      'navLinks',
      'socialLinks',
      'legalLinks',
      'budgetOptions',
      'stats',
    ],
  }),
  schema: z.object({
    siteName: z.string(),
    tagline: z.string(),
    metaDescription: z.string(),
    logo: media.nullish(),
    ogImage: media.nullish(),
    footerTagline: z.string(),
    footerBlurb: z.string(),
    address: z.string(),
    mapUrl: z.string().nullish(),
    phone: z.string(),
    email: z.string().nullish(),
    copyright: z.string().nullish(),
    navLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    socialLinks: z.array(z.object({ platform: z.string(), url: z.string() })).default([]),
    legalLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    budgetOptions: z.array(z.object({ label: z.string() })).default([]),
    stats: z
      .array(z.object({ value: z.string(), label: z.string(), prefix: z.string().nullish() }))
      .default([]),
  }),
});

const homePage = defineCollection({
  loader: strapiSingle({
    endpoint: 'home-page',
    populate: {
      heroBackground: true,
      rentalTeaserImage: true,
      servicesHeading: true,
      whatWeDoHeading: true,
      workHeading: true,
      rentalTeaserHeading: true,
      blogHeading: true,
      clientsHeading: true,
      aboutHeading: true,
      contactHeading: true,
      seo: withOgImage,
    },
    renderFields: ['whatWeDoBody', 'workIntro', 'aboutBody'],
  }),
  schema: z.object({
    heroEyebrow: z.string().nullish(),
    heroHeadlineLine1: z.string(),
    heroHeadlineAccent: z.string().nullish(),
    heroHeadlineLine2: z.string().nullish(),
    heroIntro: z.string().nullish(),
    heroBackground: media,
    heroBackgroundAlt: z.string().nullish(),
    scrollCueLabel: z.string().nullish(),
    scrollCueTarget: z.string().nullish(),

    servicesHeading: heading,

    whatWeDoHeading: heading,
    whatWeDoBody: z.string(),
    whatWeDoBodyHtml: z.string(),
    whatWeDoFootnote: z.string().nullish(),

    workHeading: heading,
    workIntro: z.string(),
    workIntroHtml: z.string(),
    workCtaLabel: z.string().nullish(),
    workCtaHref: z.string().nullish(),

    rentalTeaserHeading: heading,
    rentalTeaserBody: z.string(),
    rentalTeaserCtaLabel: z.string(),
    rentalTeaserCtaHref: z.string(),
    rentalTeaserImage: media,
    rentalTeaserImageAlt: z.string().nullish(),

    blogHeading: heading,
    blogAllPostsLabel: z.string(),

    clientsHeading: heading,

    aboutHeading: heading,
    aboutBody: z.string(),
    aboutBodyHtml: z.string(),

    contactHeading: heading,
    contactSubmitLabel: z.string(),
    contactSuccessMessage: z.string(),
    contactErrorMessage: z.string(),

    seo,
  }),
});

const rentalPage = defineCollection({
  loader: strapiSingle({
    endpoint: 'rental-page',
    populate: { heading: true, ctaHeading: true, seo: withOgImage },
    renderFields: ['ctaBody'],
  }),
  schema: z.object({
    heading,
    ctaHeading: heading,
    ctaBody: z.string(),
    ctaBodyHtml: z.string(),
    ctaPrimaryLabel: z.string(),
    ctaPrimaryHref: z.string(),
    seo,
  }),
});

const blogPage = defineCollection({
  loader: strapiSingle({ endpoint: 'blog-page', populate: { heading: true, seo: withOgImage } }),
  schema: z.object({ heading, seo }),
});

const notFoundPage = defineCollection({
  loader: strapiSingle({ endpoint: 'not-found-page', renderFields: ['body'] }),
  schema: z.object({
    title: z.string(),
    body: z.string().nullish(),
    bodyHtml: z.string().nullish(),
    ctaLabel: z.string().nullish(),
    ctaHref: z.string().nullish(),
  }),
});

export const collections = {
  services,
  clients,
  workItems,
  rentalCategories,
  blogCategories,
  posts,
  global,
  homePage,
  rentalPage,
  blogPage,
  notFoundPage,
};
