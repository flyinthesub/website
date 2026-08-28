// =====================================================================
// STRAPI CLIENT — how the website talks to the CMS.
// ---------------------------------------------------------------------
// Everything here runs at BUILD TIME only. `npm run build` reads the
// content out of Strapi once and bakes it into the finished site, so the
// published website never calls Strapi again. (The one exception is the
// contact form, which posts from the visitor's browser — see
// src/components/ContactForm.astro.)
//
// You should not need to edit this file. The address of your CMS lives in
// .env (STRAPI_URL) — see .env.example.
// =====================================================================
import { loadEnv } from 'vite';

// Astro's own env handling isn't available this early (content collections
// are loaded before the app), so read .env the way the Astro config does.
const env = { ...loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), ''), ...process.env };

/** Base URL of the Strapi instance, without a trailing slash. */
export const STRAPI_URL = (env.STRAPI_URL ?? 'http://localhost:1337').replace(/\/+$/, '');

/**
 * Optional read-only API token. Not needed by default: the CMS serves this
 * site's content to the public role, because it is a public website. Set one
 * if you lock the Strapi API down.
 */
const STRAPI_TOKEN = env.STRAPI_TOKEN ?? '';

/** Strapi's page size cap (config/api.ts `maxLimit`). */
const PAGE_SIZE = 100;

// ---------------------------------------------------------------------
// Query building
// ---------------------------------------------------------------------
/**
 * Turns a nested populate/sort object into Strapi's bracket query syntax:
 *   { seo: { populate: ['ogImage'] } }
 *   -> populate[seo][populate][0]=ogImage
 */
function toQueryPairs(value: unknown, prefix: string): string[] {
  if (value === undefined || value === null) return [];

  if (Array.isArray(value)) {
    return value.flatMap((item, i) => toQueryPairs(item, `${prefix}[${i}]`));
  }
  if (typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => toQueryPairs(item, `${prefix}[${key}]`));
  }
  return [`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`];
}

export interface StrapiQuery {
  /** Which relations, components and media to include. */
  populate?: unknown;
  /** e.g. 'order:asc' or ['publishedDate:desc'] */
  sort?: string | string[];
}

function buildQuery(query: StrapiQuery, page?: number): string {
  const pairs = [
    ...toQueryPairs(query.populate, 'populate'),
    ...toQueryPairs(query.sort, 'sort'),
  ];
  if (page !== undefined) {
    pairs.push(`pagination[page]=${page}`, `pagination[pageSize]=${PAGE_SIZE}`);
  }
  return pairs.length ? `?${pairs.join('&')}` : '';
}

// ---------------------------------------------------------------------
// Fetching
// ---------------------------------------------------------------------
async function request(path: string): Promise<any> {
  const url = `${STRAPI_URL}/api/${path}`;
  let response: Response;

  try {
    response = await fetch(url, {
      headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {},
    });
  } catch (cause) {
    throw new Error(
      `Could not reach Strapi at ${STRAPI_URL}. Is the CMS running ` +
        `(\`npm run cms\`) and is STRAPI_URL set correctly in .env?`,
      { cause }
    );
  }

  if (!response.ok) {
    throw new Error(
      `Strapi returned ${response.status} ${response.statusText} for /api/${path}. ` +
        (response.status === 403 || response.status === 401
          ? 'The public role may be missing read permission for this content type.'
          : '')
    );
  }

  return response.json();
}

/** Every entry of a collection type, following pagination to the end. */
export async function fetchCollection(endpoint: string, query: StrapiQuery = {}): Promise<any[]> {
  const entries: any[] = [];

  for (let page = 1; ; page++) {
    const { data, meta } = await request(endpoint + buildQuery(query, page));
    entries.push(...data);

    const pageCount = meta?.pagination?.pageCount ?? 1;
    if (page >= pageCount) break;
  }

  return entries;
}

/** The single entry of a single type. */
export async function fetchSingle(endpoint: string, query: StrapiQuery = {}): Promise<any> {
  const { data } = await request(endpoint + buildQuery(query));
  if (!data) {
    throw new Error(
      `Strapi has no content for the "${endpoint}" single type yet. ` +
        `Open the CMS, fill it in and press Publish.`
    );
  }
  return data;
}

// ---------------------------------------------------------------------
// Media
// ---------------------------------------------------------------------
export interface StrapiMedia {
  url: string;
  width?: number;
  height?: number;
  alternativeText?: string | null;
  name?: string;
}

/** An image ready for Astro's <Image /> component (which needs real dimensions). */
export interface ImageRef {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Absolute URL for a media file (Strapi serves relative URLs locally, absolute on Cloud). */
export function mediaUrl(file: StrapiMedia | null | undefined): string | null {
  if (!file?.url) return null;
  return file.url.startsWith('http') ? file.url : `${STRAPI_URL}${file.url}`;
}

/**
 * Maps a Strapi media object to the props <Image /> needs. Remote images must
 * carry explicit dimensions or the page shifts around as they load.
 */
export function toImage(file: StrapiMedia | null | undefined, fallbackAlt = ''): ImageRef | null {
  const src = mediaUrl(file);
  if (!src || !file?.width || !file?.height) return null;

  return {
    src,
    width: file.width,
    height: file.height,
    alt: file.alternativeText || fallbackAlt,
  };
}

/** Same as toImage, but fails the build instead of silently dropping the image. */
export function requireImage(
  file: StrapiMedia | null | undefined,
  context: string,
  fallbackAlt = ''
): ImageRef {
  const image = toImage(file, fallbackAlt);
  if (!image) {
    throw new Error(`Missing or unprocessable image for ${context}. Check it in the CMS.`);
  }
  return image;
}
