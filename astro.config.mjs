// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { insightRevisions } from './src/data/insight-revisions.mjs';
import { isSitemapPage, SITE_ORIGIN } from './src/lib/seo-policy.mjs';

export default defineConfig({
  site: SITE_ORIGIN,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: isSitemapPage,
      serialize(item) {
        const slug = /^\/insights\/([^/]+)\/$/.exec(new URL(item.url).pathname)?.[1];
        const lastmod = slug && insightRevisions[slug];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
