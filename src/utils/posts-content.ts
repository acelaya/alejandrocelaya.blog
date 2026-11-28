import { getCollection } from 'astro:content';
import { format, parse } from 'date-fns';
import { type CategoryType, PAGE_SIZE, type Post } from './posts.ts';
import { renderMarkdown } from './markdown.ts';
import { decode } from 'html-entities';

const postExcerpt = (body: string) => {
  const excerpt = renderMarkdown(body)
    .split('\n')
    // Remove HTML/JSX tags
    .flatMap((str) => str.replace(/<\/?[^>]+(>|$)/g, '').split('\n'))
    // Decode HTML entities into their actual character
    .map((str) => decode(str))
    // Filter out MDX imports
    .filter((line) => !line.startsWith('import '))
    // Get only first 6 paragraphs
    .slice(0, 6)
    .join(' ')
    // Truncate to 300 characters
    .substring(0, 300)
    .trim();

  return `${excerpt}…`;
}

export const getAllPosts = async (): Promise<Post[]> => {
  const [drafts, posts] = await Promise.all([
    import.meta.env.NODE_ENV === 'dev' ? getCollection('drafts') : Promise.resolve([]),
    getCollection('posts'),
  ]);


  return [...drafts.toReversed(), ...posts.toReversed()].map(
    ({ id, ...rest }) => {
      const [year, month, day, ...restOfSlug] = id.split('-');
      const url = `/${year}/${month}/${day}/${restOfSlug.join('-')}/`;
      const date = `${year}-${month}-${day}`;
      const formattedDate = format(parse(date, 'y-M-d', new Date()), 'dd MMMM y');
      const excerpt = rest.body && postExcerpt(rest.body);

      return {
        id,
        slug: id,
        url,
        date,
        formattedDate,
        excerpt,
        ...rest,
      };
    },
  );
}

export const getLatestPosts = async () => {
  const posts = await getAllPosts();
  return posts.slice(0, PAGE_SIZE);
};

export const getTags = async (): Promise<string[]> => {
  const posts = await getAllPosts();
  return [...new Set(posts.flatMap(({ data }) => data.tags))].sort();
};

export type PostFilter = { category: CategoryType } | { tag: string };

export const filteredPosts = async (filter: PostFilter) => {
  const posts = await getAllPosts();
  return posts.filter((post) => {
    if ('category' in filter) {
      return post.data.categories.includes(filter.category);
    }

    return post.data.tags.includes(filter.tag);
  });
};
