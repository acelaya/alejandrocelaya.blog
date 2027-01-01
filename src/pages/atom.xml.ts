import rss from '@astrojs/rss';
import { parseISO } from 'date-fns';
import { config } from '../../config/config';
import { getAllPosts } from '../utils/posts-content.ts';
import { renderMDX } from '../utils/markdown';

export async function GET() {
  const posts = await getAllPosts();

  return rss({
    title: config.SITE_TITLE,
    description: config.SITE_SUBTITLE,
    site: config.SITE_URL,
    items: await Promise.all(posts.map(async (post) => ({
      title: post.data.title,
      link: post.url,
      pubDate: parseISO(post.date),
      description: post.data.title,
      content: await renderMDX(post)
    }))),
  });
}
