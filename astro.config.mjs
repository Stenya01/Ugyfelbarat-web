import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Az éles domain. Ha még nem az új oldal fut rajta, a sitemap akkor is ezt használja.
export default defineConfig({
  site: 'https://ugyfelbaratingatlan.hu',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/koszonjuk/') })],
});
