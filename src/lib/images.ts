// =====================================================================
// IMAGE HELPERS — for the two places <Image /> can't be used.
// ---------------------------------------------------------------------
// <Image /> handles nearly everything, but a couple of spots need a plain
// URL string instead of markup: a <video poster="…"> attribute and the
// og:image meta tag. Left alone those would point straight at Strapi,
// which is exactly the runtime dependency this setup avoids — so they go
// through Astro's optimizer here and end up as local files in dist/.
// =====================================================================
import { getImage } from 'astro:assets';
import { toImage, type StrapiMedia } from './strapi';

/**
 * Optimizes a CMS image and returns the built site's own path for it
 * (e.g. '/_astro/hero-bg.abc123.webp'), or null if there is no image.
 *
 * `width` is a maximum: smaller originals are left at their own size
 * rather than being scaled up.
 */
export async function optimizedSrc(
  media: StrapiMedia | null | undefined,
  width: number
): Promise<string | null> {
  const image = toImage(media);
  if (!image) return null;

  const targetWidth = Math.min(width, image.width);

  const optimized = await getImage({
    src: image.src,
    width: targetWidth,
    height: Math.round((targetWidth / image.width) * image.height),
    format: 'webp',
  });

  return optimized.src;
}
