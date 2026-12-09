import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'sourced-materials'>;

/** Published posts, newest first. Drafts show in `npm run dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'sourced-materials',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "9 December 2026" — British order, to match the site's spelling. */
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
