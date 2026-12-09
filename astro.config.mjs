// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL is set by the deploy workflow (an Actions variable). While the site is
// being tested it is https://factoring101.github.io; at launch it becomes
// https://factoring101.org.
export default defineConfig({
  site: process.env.SITE_URL || 'https://factoring101.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
