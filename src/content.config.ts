// =====================================================================
// CONTENT COLLECTIONS — tells Astro about the blog.
// Every .md file in src/content/blog/ becomes a blog post automatically.
// The schema below defines what the "frontmatter" (the bit between ---
// at the top of each post) must contain; the build fails with a helpful
// error if a post is missing something.
// =====================================================================
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      /** Path to the post's cover image, relative to the .md file. */
      cover: image(),
      coverAlt: z.string().default(''),
    }),
});

export const collections = { blog };
