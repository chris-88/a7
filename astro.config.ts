import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeWiki from './src/plugins/rehype-wiki.mjs';

export default defineConfig({
  site: 'https://a7.chrisquinn.ie',
  trailingSlash: 'always',
  compressHTML: false,
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/search/') && !page.includes('/404'),
    }),
  ],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeWiki], smartypants: true }),
  },
});
