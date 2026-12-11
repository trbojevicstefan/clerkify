// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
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
    sitemap({ filter: isSitemapPage }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
