import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { sitemapOptions } from './src/config/sitemap.ts';

export default defineConfig({
  // Host canónico (con www): debe coincidir con <link rel="canonical">, hreflang y robots.txt
  site: 'https://www.lidunax.com',
  integrations: [
    tailwind(),
    react(),
    sitemap(sitemapOptions)
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
