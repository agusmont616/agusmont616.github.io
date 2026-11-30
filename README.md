# agusmont616.github.io

Portfolio personal de **Agustín Montaña Larralde**, estudiante de Ingeniería en Informática (UCU, Montevideo).

**Sitio:** https://agusmont616.github.io · **English:** https://agusmont616.github.io/en/

![Captura del sitio](docs/screenshot.png)

## Stack

- [Astro 7](https://astro.build) con TypeScript en modo estricto
- CSS propio con custom properties (design tokens) y estilos con scope por componente
- Content collections con schema Zod para los proyectos
- i18n nativo de Astro: español (`/`) e inglés (`/en/`)
- Fuentes self-hosted con [Fontsource](https://fontsource.org): Fraunces, Inter y JetBrains Mono
- Imágenes optimizadas con `<Image />` (WebP y `srcset` generados en el build)
- Deploy a GitHub Pages con GitHub Actions

El sitio resultante es HTML y CSS estáticos: **no envía JavaScript al navegador**.

## Decisiones de arquitectura

**¿Por qué Astro?** El sitio es contenido estático. Astro genera HTML en el build y, por defecto, no envía JavaScript al cliente. Eso da páginas livianas y rápidas sin renunciar a componentes, tipos y un sistema de build moderno. No hay framework de UI (React, Vue) porque no hay nada interactivo que lo justifique.

**¿Por qué content collections?** Cada proyecto es un archivo Markdown con frontmatter. Un schema de Zod ([`src/content.config.ts`](src/content.config.ts)) valida ese frontmatter en el build: si falta un campo o una URL está mal escrita, el build falla en vez de publicar algo roto. Agregar un proyecto es agregar un archivo, sin tocar componentes.

**¿Por qué CSS propio y no Tailwind?** Quería entender y poder explicar cada estilo. Todos los valores (colores, tipografía, espaciado) salen de [`src/styles/tokens.css`](src/styles/tokens.css), y cada componente tiene sus estilos con scope en su propio `<style>`, así que no hay colisiones de clases.

**¿Cómo funciona el i18n?** Español es el idioma por defecto y vive en la raíz; inglés vive en `/en/`. Astro deduce el idioma de cada página por su ruta (`Astro.currentLocale`). Los textos de interfaz están en [`src/i18n/ui.ts`](src/i18n/ui.ts), un objeto tipado: si falta una traducción, `astro check` da error. Los datos personales (experiencia, formación, skills) están en [`src/data/profile.ts`](src/data/profile.ts), también con los dos idiomas obligatorios por tipo.

**Accesibilidad.** HTML semántico, link para saltar al contenido, foco visible en todo lo interactivo, `prefers-reduced-motion` respetado y contraste WCAG AA verificado en todos los textos. El violeta de marca (`#5E00A9`) tiene poco contraste sobre negro, así que solo se usa como fondo o como detalle; para texto violeta hay una variante clara (`#A779DB`, 6:1).

**SEO.** `title` y `description` por idioma, canonical, `hreflang`, Open Graph con imagen, `sitemap-index.xml` generado por `@astrojs/sitemap` y `robots.txt`.

## Estructura

```
src/
  components/        Secciones de la home y componentes reutilizables
  content/projects/  Un .md por proyecto, en es/ y en/
  content.config.ts  Schema de la colección de proyectos
  data/profile.ts    Experiencia, formación, skills, contacto y CV
  i18n/              Textos de interfaz (ui.ts) y helpers (utils.ts)
  layouts/           BaseLayout: <head>, fuentes, header y footer
  pages/             index.astro (es), en/index.astro, 404.astro
  styles/            tokens.css y global.css
public/
  cv/                CV en PDF
.github/workflows/   Deploy a GitHub Pages
```

## Correrlo localmente

Requiere Node.js 22.23.4 o superior.

```sh
npm install
npm run dev           # servidor de desarrollo en http://localhost:4321
npm run build         # astro check (tipos) + build estático en dist/
npm run preview       # sirve dist/ para probar el build
npm run format        # formatea todo con Prettier
```

## Cómo agregar un proyecto

1. Agregar la captura en `src/assets/projects/` (idealmente 1600 × 1000).
2. Crear `src/content/projects/es/<nombre>.md` y `src/content/projects/en/<nombre>.md`:

   ```md
   ---
   title: Nombre del proyecto
   summary: Una línea que diga qué es.
   stack: [TypeScript, React]
   repo: https://github.com/usuario/repo
   demo: https://... # opcional
   cover: ../../../assets/projects/<nombre>.png
   coverAlt: Captura de pantalla de ...
   featured: false # true = se muestra en grande, primero
   order: 4 # menor = aparece antes
   lang: es
   ---

   Descripción en Markdown.
   ```

   Para una app con varias pantallas (como TarimApp), en lugar de `cover` y `coverAlt` se puede usar una galería. Las capturas se muestran numeradas y en orden:

   ```yaml
   gallery:
     - src: ../../../assets/projects/<nombre>/1-inicio.png
       alt: Descripción de la pantalla para lectores de pantalla.
       caption: Texto corto debajo de la captura
   ```

3. `npm run build`. Si falta algún campo, el error dice cuál.

## Deploy

Cada push a `main` corre [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): instala dependencias, verifica los tipos, construye el sitio y lo publica en GitHub Pages. En la configuración del repo, **Settings → Pages → Source** tiene que estar en **GitHub Actions**.

La versión anterior del sitio (un solo HTML) está conservada en el tag [`v1-legacy`](https://github.com/agusmont616/agusmont616.github.io/tree/v1-legacy).
