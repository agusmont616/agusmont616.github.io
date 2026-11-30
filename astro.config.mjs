// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL final del sitio. Astro la usa para generar URLs absolutas
  // (canonical, Open Graph, sitemap). Al ser un sitio de usuario de
  // GitHub Pages se sirve desde la raíz, así que no hace falta `base`.
  site: 'https://agusmont616.github.io',
});
