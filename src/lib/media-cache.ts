// =====================================================================
// MEDIA CACHE — copies files out of Strapi and into the built site.
// ---------------------------------------------------------------------
// Images that go through Astro's <Image /> component are downloaded and
// optimized by Astro itself. Two kinds of file can't take that route:
//
//   • work-carousel videos (Astro doesn't process video), and
//   • images written inside a blog post's markdown body.
//
// Those are fetched here at build time and written into public/, so the
// deployed site serves them from its own host. Without this the published
// pages would link straight at Strapi, and every visitor would cost CMS
// bandwidth — and break if the CMS went down.
//
// Files are cached by name: the second build skips anything already there.
// =====================================================================
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

const exists = (file: string) =>
  access(file).then(
    () => true,
    () => false
  );

/**
 * Downloads `url` into public/<subdir>/ and returns the site-root path to
 * use in markup (e.g. '/videos/work-01.mp4').
 *
 * Strapi's upload names are already content-hashed, so a changed file
 * arrives under a new name and is re-fetched automatically.
 */
export async function cacheMedia(url: string, subdir: string): Promise<string> {
  const filename = path.basename(new URL(url, 'http://placeholder').pathname);
  const destDir = path.join(PUBLIC_DIR, subdir);
  const dest = path.join(destDir, filename);
  const publicPath = `/${subdir}/${filename}`;

  if (await exists(dest)) return publicPath;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not download ${url} from the CMS (${response.status}).`);
  }

  await mkdir(destDir, { recursive: true });
  await writeFile(dest, Buffer.from(await response.arrayBuffer()));

  return publicPath;
}
