// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL final del sitio. Astro la usa para generar URLs absolutas
  // (canonical, Open Graph, sitemap). Al ser un sitio de usuario de
  // GitHub Pages se sirve desde la raíz, así que no hace falta `base`.
  site: 'https://agusmont616.github.io',

  // i18n nativo: español sin prefijo (/), inglés bajo /en/.
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      // Agrega los enlaces alternativos entre idiomas (hreflang) al sitemap.
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en' },
      },
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
});
