// =====================================================================
// CONTENT HELPERS — short, readable ways to reach the CMS singletons.
// ---------------------------------------------------------------------
// Collections (services, clients, posts…) are read with Astro's normal
// `getCollection('services')`. The single types — global settings and the
// per-page copy — each hold exactly one entry, and these helpers fetch it
// and fail with a useful message if it hasn't been filled in yet.
// =====================================================================
import { getEntry } from 'astro:content';

type SingleCollection = 'global' | 'homePage' | 'rentalPage' | 'blogPage' | 'notFoundPage';

async function single<C extends SingleCollection>(collection: C) {
  const entry = await getEntry(collection, 'default');
  if (!entry) {
    throw new Error(
      `The "${collection}" single type is empty in Strapi. Open the CMS, fill it in and Publish.`
    );
  }
  return entry.data;
}

/** Site-wide identity, contact details, socials, stats and form options. */
export const getGlobal = () => single('global');

/** Every piece of copy on the home page. */
export const getHomePage = () => single('homePage');

/** Headings and closing call-to-action on /rental. */
export const getRentalPage = () => single('rentalPage');

/** Heading and SEO for /blog. */
export const getBlogPage = () => single('blogPage');

/** Copy shown on the 404 page. */
export const getNotFoundPage = () => single('notFoundPage');

/** A phone number as a tel: href. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

/** The site's date format, used on post cards and post headers. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
