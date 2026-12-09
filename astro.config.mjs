// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://factoring101.org',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
