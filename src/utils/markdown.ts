import { getContainerRenderer as mdxContainerRenderer } from '@astrojs/mdx';
import { getContainerRenderer as reactContainerRenderer } from "@astrojs/react/container-renderer";
import { loadRenderers } from 'astro:container';
import { render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { AstroCollectionEntry, Post } from './posts';

const container = await AstroContainer.create({
  renderers: await loadRenderers([mdxContainerRenderer(), reactContainerRenderer()]),
});

export const renderMDX = async (post: AstroCollectionEntry): Promise<string> => {
  const { Content } = await render(post);
  return container.renderToString(Content);
}
