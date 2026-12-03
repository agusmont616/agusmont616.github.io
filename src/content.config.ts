import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Colección de proyectos: cada archivo Markdown en src/content/projects/<idioma>/
 * es un proyecto. El frontmatter se valida con este schema en tiempo de build,
 * así que un dato faltante o mal escrito rompe el build en vez de llegar al sitio.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** Una o dos líneas: qué es y qué problema resuelve. */
        summary: z.string().max(220),
        stack: z.array(z.string()).min(1),
        /**
         * `project`: proyecto propio con código público (`repo`).
         * `case-study`: trabajo en equipo con código privado; se enlaza una
         * credencial (`credential`) en lugar del repositorio.
         */
        type: z.enum(['project', 'case-study']).default('project'),
        repo: z.url().optional(),
        credential: z.url().optional(),
        demo: z.url().optional(),
        /**
         * Imagen única 16:10. Ruta relativa al .md; `image()` la valida y la
         * prepara para <Image />.
         */
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /**
         * Secuencia de capturas (p. ej. pantallas de una app móvil). Si existe,
         * se muestra en lugar de `cover`, en orden y numerada.
         */
        gallery: z
          .array(
            z.object({
              src: image(),
              alt: z.string(),
              caption: z.string(),
            }),
          )
          .min(1)
          .optional(),
        /** Los destacados se muestran en grande, antes que el resto. */
        featured: z.boolean().default(false),
        /** Orden de aparición (menor = primero). */
        order: z.number().int(),
        lang: z.enum(['es', 'en']),
      })
      .refine((p) => p.gallery || (p.cover && p.coverAlt), {
        message: 'Cada proyecto necesita `gallery`, o `cover` junto con `coverAlt`.',
      })
      .refine((p) => (p.type === 'case-study' ? p.credential && !p.repo : p.repo), {
        message:
          'Un `project` necesita `repo`; un `case-study` necesita `credential` y no lleva `repo`.',
      }),
});

export const collections = { projects };
