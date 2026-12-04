// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://clerkify.io',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // 404 and the private /dev/ test routes stay out of the sitemap
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404') && !page.includes('/dev/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
