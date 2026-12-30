import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://havalahanson.com',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thank-you/') })],
});
