# Plan: rehacer mi portfolio con Astro

## Contexto

Soy Agustín Montaña Larralde, estudiante de 3.er año de Ingeniería en Informática (UCU, Montevideo). Estoy buscando mi primer trabajo en IT (desarrollo junior y también soporte/infraestructura) a partir de enero de 2027.

Mi portfolio actual (este repo, publicado en https://agusmont616.github.io) es un único HTML generado con IA, con datos desactualizados. Quiero rehacerlo desde cero como un proyecto bien armado, porque los reclutadores técnicos van a mirar también el código del repo.

## Cómo quiero trabajar (importante)

- **Vamos por fases.** Al terminar cada fase, frená, explicame qué hiciste y por qué, y esperá mi OK antes de seguir.
- **Explicame las decisiones.** Tengo que poder explicar cada parte del proyecto en una entrevista. Cuando introduzcas un concepto de Astro (content collections, islands, i18n routing, etc.), explicámelo en 2 o 3 líneas.
- **Dejame escribir algunas partes.** Si hay algo razonablemente simple (un componente, un estilo), proponeme que lo haga yo y después revisalo.
- **Un commit por paso lógico**, con mensajes en formato Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `style:`).
- **Trabajá en una rama `astro`.** No toques `main` hasta que el sitio nuevo esté terminado y lo haya aprobado. Antes de empezar, creá un tag `v1-legacy` sobre el estado actual de `main` para conservar la versión vieja.
- **Antes de usar cualquier API de Astro, verificá la documentación de la versión estable actual.** No asumas sintaxis de versiones viejas.

## Decisiones técnicas

- **Astro (última versión estable) + TypeScript en modo estricto.**
- **Sin framework de UI** (ni React ni Vue): el sitio es contenido estático y no necesita JavaScript del lado del cliente. Componentes `.astro` y casi cero JS.
- **CSS propio con custom properties** (design tokens) y estilos con scope por componente. Sin Tailwind ni librerías de componentes: quiero entender y poder explicar cada estilo.
- **Content collections** para los proyectos: cada proyecto es un archivo Markdown con frontmatter validado por un schema (zod). Agregar un proyecto = agregar un archivo.
- **i18n nativo de Astro**: español (idioma por defecto, sin prefijo en la URL) e inglés (`/en/`). Los textos de interfaz van en un archivo de traducciones tipado, no hardcodeados en los componentes.
- **Fuentes self-hosted con `@fontsource`** (nada de Google Fonts por CDN).
- **Imágenes con el componente `<Image />` de Astro** (optimización y formatos modernos automáticos).
- **Deploy a GitHub Pages con GitHub Actions**: cada push a `main` construye y publica. Como es un sitio de usuario (`agusmont616.github.io`), no hace falta `base`.

## Diseño

### Dirección general

Sobrio, oscuro y elegante. Que se vea como el sitio de alguien prolijo, no como una plantilla. **Nada de gradientes, brillos, glow, neón, glassmorphism ni animaciones llamativas.** Mucho espacio en blanco (en este caso, negro), jerarquía tipográfica clara y un solo color de acento usado con moderación.

### Colores (tokens)

| Token                 | Valor     | Uso                                                                                  |
| --------------------- | --------- | ------------------------------------------------------------------------------------ |
| `--color-bg`          | `#0A0A0B` | Fondo principal (negro casi puro)                                                    |
| `--color-surface`     | `#121214` | Tarjetas, bloques destacados                                                         |
| `--color-border`      | `#232327` | Bordes y separadores                                                                 |
| `--color-text`        | `#E8E6EC` | Texto principal                                                                      |
| `--color-text-muted`  | `#A1A1AA` | Texto secundario, fechas, metadatos                                                  |
| `--color-accent`      | `#5E00A9` | Color principal: fondos de botones, tags, bordes de acento, detalles                 |
| `--color-accent-text` | `#A779DB` | Versión clara del acento, **solo** para texto sobre fondo oscuro: links, hover, foco |

**Regla de accesibilidad:** `#5E00A9` sobre el fondo negro tiene un contraste de apenas 1,9:1, así que **nunca** se usa para texto ni para el anillo de foco. Sirve como color de fondo (texto blanco sobre `#5E00A9` tiene 10:1) o como acento decorativo. Para links y texto en violeta se usa `--color-accent-text` (6:1 sobre el fondo). Todo el texto debe cumplir WCAG AA.

### Tipografía

- **Títulos:** `Fraunces` (serif variable, elegante), peso 400–500, sin itálicas exageradas.
- **Cuerpo:** `Inter`.
- **Detalles técnicos** (stack, tags, fechas): `JetBrains Mono`, en tamaño chico.
- **Tamaños más grandes que lo habitual:**
  - Texto base: `1.125rem` (18 px), `line-height: 1.7`.
  - H1: `clamp(2.75rem, 6vw, 4.5rem)`.
  - H2: `clamp(1.75rem, 3.5vw, 2.5rem)`.
  - Ancho máximo de los párrafos: unos `65ch`.
- Escala tipográfica definida en tokens (`--text-sm`, `--text-base`, `--text-lg`, etc.).

### Interacción

- Hover sutil (cambio de color o subrayado), transiciones cortas (≤ 200 ms).
- Respetar `prefers-reduced-motion`.
- Foco de teclado visible en todos los elementos interactivos.
- Diseño mobile-first y responsive.

## Contenido

### Encabezado / Hero

- Nombre: **Agustín Montaña Larralde**
- Línea: "Desarrollador junior · Estudiante de Ingeniería en Informática"
- Bajada (2 líneas): estudiante de 3.er año en la UCU, orientado a back-end y full-stack. Desarrollo herramientas que resuelven problemas reales; una de ellas se usa hoy en la operación de una empresa de eventos.
- Botones: "Ver proyectos" y "Descargar CV".
- Disponibilidad: "Disponible desde enero de 2027 · 6 horas, turno mañana".

### Proyectos (content collection)

Schema sugerido para cada proyecto: `title`, `summary`, `stack` (array), `repo` (URL), `demo` (URL, opcional), `cover` (imagen), `featured` (boolean), `order` (número), `lang` (`es` | `en`).

1. **TarimApp: calculadora de escenarios modulares**
   - Stack: React Native, Expo, TypeScript.
   - Repo: https://github.com/agusmont616/tarimApp
   - Se dibuja la planta del escenario en una cuadrícula y la app calcula los paneles, patas y barandas necesarios. El algoritmo prioriza paneles de 2x1, completa con 1x1 y deriva patas y barandas sin duplicados. La lógica de cálculo está desacoplada de la interfaz. **Se usa en la empresa donde trabajo cada vez que se arma un escenario.**
2. **Sistema de presupuestos para eventos**
   - Stack: React, Electron.
   - Repo: https://github.com/agusmont616/aplicacion-presupuestos
   - Aplicación de escritorio con un catálogo de ítems por categoría (audio, iluminación, estructura y video). Permite armar presupuestos, calcular totales y exportarlos a XLSX o PDF.
3. **Script de backup automatizado**
   - Stack: Bash, Linux. Proyecto en equipo del curso de Sistemas Operativos.
   - Repo: _(te paso el link)_
   - Backups configurables entre origen y destino, con registro detallado de cada ejecución.

Las capturas de pantalla te las paso yo. Mientras tanto, usá placeholders neutros del tamaño correcto.

### Experiencia

- **Técnico de Eventos, LUMA (ex Nandina)** · 2022 – Actualidad. Más de 1.000 eventos en vivo (conciertos, streaming, conferencias, fiestas). Sonidista de El Reja. Redes locales para control de consolas digitales (Behringer X32, Midas M32), AES50, vMix y streaming. Diagnóstico de fallas en vivo.
- **Producción técnica de eventos, freelance** · 2022 – Actualidad.

### Formación y skills

- Ingeniería en Informática, Universidad Católica del Uruguay (3.er año en curso).
- Técnico en Sonido y Producción Musical, Instituto "La Zapada".
- Skills agrupadas en pocas líneas: lenguajes (C#, Java, Python, JavaScript, TypeScript, SQL, Bash), frameworks (.NET 8, React, React Native, Electron), herramientas (Git, Linux) y redes (TCP/IP, DHCP, switching).
- Idiomas: español nativo; inglés B1 (comprensión lectora B2).

### Contacto

Email (agustinmont2001@gmail.com), GitHub y LinkedIn (https://linkedin.com/in/agustin-montania-larralde). **Sin formulario de contacto**: un link `mailto:` alcanza.

### CV descargables

En `public/cv/`, dos versiones por idioma: desarrollo y soporte/infraestructura. Los PDF te los paso yo.

## Estructura de carpetas sugerida

```
src/
  components/      # Header, Footer, ProjectCard, Section, LanguageSwitcher…
  layouts/         # BaseLayout.astro (head, meta, fuentes, estilos globales)
  content/
    projects/
      es/          # tarimapp.md, presupuestos.md, backup.md
      en/
  content.config.ts
  i18n/            # ui.ts (traducciones) + utils.ts (helpers tipados)
  pages/
    index.astro
    en/index.astro
  styles/
    tokens.css     # colores, tipografía, espaciado
    global.css     # reset y estilos base
public/
  cv/
  favicon.svg
.github/workflows/deploy.yml
```

## Fases

**Fase 0: Preparación**
Tag `v1-legacy`, rama `astro`, borrar el HTML viejo en esa rama, inicializar Astro con TypeScript estricto, configurar Prettier y el `.gitignore`.

**Fase 1: Base de diseño**
`tokens.css`, `global.css`, fuentes con `@fontsource`, `BaseLayout` con meta tags. Una página de prueba que muestre la tipografía y los colores, para que yo los apruebe antes de seguir.

**Fase 2: Content collection de proyectos**
Schema con zod, los 3 proyectos en español, el componente `ProjectCard` y la sección de proyectos.

**Fase 3: Resto de las secciones**
Hero, experiencia, formación y skills, contacto, header con navegación y footer.

**Fase 4: Inglés**
Traducciones de la interfaz, proyectos en `en/`, selector de idioma y la página `/en/`.

**Fase 5: Deploy**
Workflow de GitHub Actions para Pages. Explicame qué tengo que cambiar en la configuración del repo (Settings → Pages → Source: GitHub Actions). Recién acá se mergea `astro` a `main`.

**Fase 6: Calidad y README**

- Lighthouse: 95 o más en las 4 categorías.
- SEO: `title` y `description` por idioma, Open Graph con imagen, `hreflang`, sitemap (`@astrojs/sitemap`).
- Accesibilidad: HTML semántico, `alt` en imágenes, navegación por teclado y contraste verificado.
- README: qué es, stack, decisiones de arquitectura (por qué Astro, por qué content collections, por qué CSS propio), cómo correrlo localmente, cómo agregar un proyecto y una captura del sitio.

## Criterios de aceptación

- Sin JavaScript en el cliente, salvo que alguna parte lo justifique (y me lo expliques).
- `npm run build` sin errores ni warnings, y `astro check` sin errores de tipos.
- Se ve bien a 375 px, 768 px y 1440 px de ancho.
- Ningún texto incumple el contraste AA.
- Agregar un proyecto nuevo requiere solo crear un archivo Markdown.

## Qué NO hacer

- No agregar dependencias innecesarias (librerías de animación, de íconos completas, frameworks de UI).
- No usar gradientes, brillos ni efectos de neón.
- No inventar datos sobre mí: si falta algo, preguntame o dejá un placeholder claro marcado con `TODO`.
- No publicar en `main` antes de que apruebe el resultado.
