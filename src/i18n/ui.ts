/**
 * Textos de interfaz por idioma.
 *
 * El objeto `es` define las claves. El tipo de `en` se deriva de él, así que si
 * falta una traducción (o sobra una clave), `astro check` falla.
 */

export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

/** Etiquetas de idioma para `og:locale`. */
export const ogLocales: Record<Lang, string> = {
  es: 'es_UY',
  en: 'en_US',
};

/** IDs de las secciones de la home: las anclas de la URL quedan en el idioma de la página. */
export type SectionKey = 'projects' | 'experience' | 'education' | 'contact';

export const sectionIds: Record<Lang, Record<SectionKey, string>> = {
  es: {
    projects: 'proyectos',
    experience: 'experiencia',
    education: 'formacion',
    contact: 'contacto',
  },
  en: {
    projects: 'projects',
    experience: 'experience',
    education: 'education',
    contact: 'contact',
  },
};

const es = {
  // Metadatos
  'meta.title': 'Agustín Montaña Larralde · Desarrollador junior',
  'meta.description':
    'Portfolio de Agustín Montaña Larralde, estudiante de Ingeniería en Informática en la UCU (Montevideo). Desarrollo back-end y full-stack, proyectos y experiencia.',
  'meta.ogImageAlt': 'Agustín Montaña Larralde, desarrollador junior',

  // Navegación
  'nav.label': 'Navegación principal',
  'nav.home': 'Inicio',
  'theme.toggle': 'Cambiar a',
  'theme.light': 'tema claro',
  'theme.dark': 'tema oscuro',
  'nav.projects': 'Proyectos',
  'nav.experience': 'Experiencia',
  'nav.education': 'Formación',
  'nav.contact': 'Contacto',
  'nav.skipToContent': 'Saltar al contenido',
  'lang.label': 'Idioma',
  'lang.switchTo': 'Ver en español',

  // Hero
  'hero.role': 'Desarrollador junior · Estudiante de Ingeniería en Informática',
  'hero.intro':
    'Estudiante de 3er año en la UCU, orientado a back-end y full-stack. Desarrollo herramientas que resuelven problemas reales; una de ellas se usa hoy en la operación de una empresa de eventos.',
  'hero.ctaProjects': 'Ver proyectos',
  'hero.ctaCv': 'Descargar CV',
  'hero.availability': 'Disponible desde enero de 2027 · 6 horas, turno mañana',
  'hero.location': 'Montevideo, Uruguay',

  // Proyectos
  'projects.title': 'Proyectos',
  'projects.intro': 'Herramientas que construí para resolver problemas concretos.',
  'projects.featured': 'En uso real',
  'projects.repo': 'Código',
  'projects.credential': 'Ver credencial',
  'projects.caseStudy': 'Caso de estudio',
  'projects.demo': 'Demo',
  'projects.stack': 'Tecnologías',
  'projects.gallery': 'Capturas de',

  // Experiencia
  'experience.title': 'Experiencia',
  'experience.present': 'Actualidad',

  // Formación y skills
  'education.title': 'Formación y skills',
  'education.studies': 'Estudios',
  'education.skills': 'Skills',
  'education.languages': 'Idiomas',

  // Contacto
  'contact.title': 'Contacto',
  'contact.lead': '¿Tenés una posición abierta o un proyecto en mente?',
  'contact.body':
    'Estoy buscando mi primer trabajo en IT, en desarrollo o en soporte e infraestructura. La forma más rápida de llegar a mí es por email.',
  'contact.email': 'Email',
  'contact.cv': 'Currículum',
  'contact.cvDev': 'CV · Desarrollo',
  'contact.cvSupport': 'CV · Soporte e infraestructura',
  'contact.cvInSpanish': '(en español)',

  // Footer
  'footer.source': 'Código fuente',
  'footer.builtWith': 'Hecho con Astro, sin JavaScript en el cliente.',
  'footer.backToTop': 'Volver arriba',

  // 404
  '404.title': 'Página no encontrada',
  '404.body': 'La página que buscás no existe o cambió de lugar.',
  '404.back': 'Volver al inicio',
} as const;

type UIKey = keyof typeof es;

const en: Record<UIKey, string> = {
  'meta.title': 'Agustín Montaña Larralde · Junior Developer',
  'meta.description':
    'Portfolio of Agustín Montaña Larralde, Computer Engineering student at UCU (Montevideo). Back-end and full-stack development, projects and experience.',
  'meta.ogImageAlt': 'Agustín Montaña Larralde, junior developer',

  'nav.label': 'Main navigation',
  'nav.home': 'Home',
  'theme.toggle': 'Switch to',
  'theme.light': 'light theme',
  'theme.dark': 'dark theme',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.education': 'Education',
  'nav.contact': 'Contact',
  'nav.skipToContent': 'Skip to content',
  'lang.label': 'Language',
  'lang.switchTo': 'View in English',

  'hero.role': 'Junior Developer · Computer Engineering Student',
  'hero.intro':
    'Third-year student at UCU, focused on back-end and full-stack development. I build tools that solve real problems; one of them is part of the day-to-day operation of an events company.',
  'hero.ctaProjects': 'View projects',
  'hero.ctaCv': 'Download CV',
  'hero.availability': 'Available from January 2027 · 6 hours a day, morning shift',
  'hero.location': 'Montevideo, Uruguay',

  'projects.title': 'Projects',
  'projects.intro': 'Tools I built to solve concrete problems.',
  'projects.featured': 'In real use',
  'projects.repo': 'Code',
  'projects.credential': 'View credential',
  'projects.caseStudy': 'Case study',
  'projects.demo': 'Demo',
  'projects.stack': 'Tech stack',
  'projects.gallery': 'Screenshots of',

  'experience.title': 'Experience',
  'experience.present': 'Present',

  'education.title': 'Education & skills',
  'education.studies': 'Studies',
  'education.skills': 'Skills',
  'education.languages': 'Languages',

  'contact.title': 'Contact',
  'contact.lead': 'Have an open position or a project in mind?',
  'contact.body':
    "I'm looking for my first job in IT, in software development or in support and infrastructure. Email is the fastest way to reach me.",
  'contact.email': 'Email',
  'contact.cv': 'Résumé',
  'contact.cvDev': 'CV · Development',
  'contact.cvSupport': 'CV · Support & infrastructure',
  'contact.cvInSpanish': '(in Spanish)',

  'footer.source': 'Source code',
  'footer.builtWith': 'Built with Astro, with no client-side JavaScript.',
  'footer.backToTop': 'Back to top',

  '404.title': 'Page not found',
  '404.body': "The page you're looking for doesn't exist or has moved.",
  '404.back': 'Back to home',
};

export const ui: Record<Lang, Record<UIKey, string>> = { es, en };

export type { UIKey };
