import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Sourced Materials — the site's blog. One Markdown file per post in
 * src/content/sourced-materials/, with its photos beside it. The file name is
 * the post's URL (`lime-plaster.md` → /sourced-materials/lime-plaster).
 * Files starting with `_` are ignored, which keeps `_template.md` out.
 *
 * The fields are fixed so a CMS can be added later: Decap, Keystatic or Tina
 * edit these same files in place; a hosted CMS would import them once.
 */
const sourcedMaterials = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/sourced-materials' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Publication date, YYYY-MM-DD. Posts list newest first. */
      date: z.coerce.date(),
      /** One or two sentences for the index, search results and link previews. */
      summary: z.string(),
      cover: image().optional(),
      /** Required whenever there's a cover. */
      coverAlt: z.string().optional(),
      /** Drafts build locally but never on the live site. */
      draft: z.boolean().default(false),
    }).refine((post) => !post.cover || post.coverAlt, {
      message: 'coverAlt is required when a post has a cover photo',
      path: ['coverAlt'],
    }),
});

export const collections = { 'sourced-materials': sourcedMaterials };
