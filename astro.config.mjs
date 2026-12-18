// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site lives at https://factoring101.org. The Actions variable SITE_URL can
// override this (any other address also hides the build from search engines).
export default defineConfig({
  site: process.env.SITE_URL || 'https://factoring101.org',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
