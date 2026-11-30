/**
 * Datos personales del sitio (experiencia, formación, skills, contacto).
 *
 * Están separados de `i18n/ui.ts` a propósito: ahí van los textos de la
 * interfaz; acá, el contenido sobre mí. Cada texto visible está en los dos
 * idiomas gracias al tipo `Localized`, así que el compilador avisa si falta uno.
 */
import type { Lang } from '../i18n/ui';

type Localized<T = string> = Record<Lang, T>;

export const person = {
  name: 'Agustín Montaña Larralde',
  email: 'agustinmont2001@gmail.com',
  github: 'https://github.com/agusmont616',
  linkedin: 'https://www.linkedin.com/in/agustin-montania-larralde/',
  repo: 'https://github.com/agusmont616/agusmont616.github.io',
} as const;

// ---------------------------------------------------------------------------
// CV descargables (en public/cv/)
// ---------------------------------------------------------------------------

export type CvKind = 'dev' | 'support';

/**
 * Un PDF por versión (desarrollo / soporte) y por idioma. Si falta el de un
 * idioma, `getCv()` ofrece el del idioma por defecto (español).
 * TODO: agregar las versiones en inglés.
 */
export const cvFiles: Record<CvKind, Partial<Localized>> = {
  dev: {
    es: '/cv/CV Agustín Montaña Larralde - Desarrollo.pdf',
  },
  support: {
    es: '/cv/CV Agustín Montaña Larralde - Soporte e infraestructura.pdf',
  },
};

export interface CvLink {
  /** URL ya codificada (los nombres de archivo tienen espacios y tildes). */
  href: string;
  /** Idioma real del PDF: puede no coincidir con el de la página. */
  lang: Lang;
}

export function getCv(kind: CvKind, lang: Lang): CvLink | undefined {
  const files = cvFiles[kind];
  const fileLang: Lang | undefined = files[lang] ? lang : files.es ? 'es' : undefined;
  const path = fileLang ? files[fileLang] : undefined;
  return path && fileLang ? { href: encodeURI(path), lang: fileLang } : undefined;
}

// ---------------------------------------------------------------------------
// Experiencia
// ---------------------------------------------------------------------------

export interface ExperienceItem {
  role: Localized;
  org: Localized;
  start: number;
  /** `null` = hasta la actualidad. */
  end: number | null;
  highlights: Localized<string[]>;
  tags?: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: { es: 'Técnico de Eventos', en: 'Event Technician' },
    org: { es: 'LUMA (ex Nandina)', en: 'LUMA (formerly Nandina)' },
    start: 2022,
    end: null,
    highlights: {
      es: [
        'Más de 1.000 eventos en vivo: conciertos, streaming, conferencias y fiestas, con picos de hasta 20 eventos por semana. Sonidista de El Reja en sus presentaciones en vivo.',
        'Configuración de redes locales (direccionamiento IP, DHCP, switches, Wi-Fi) para controlar consolas digitales Behringer X32/XAir y Midas M32 desde tablets.',
        'Interconexión de consolas y stageboxes digitales por AES50, y transmisión de video por red con NDI. Operación de vMix y streaming en vivo.',
        'Diagnóstico y resolución de fallas de hardware, red y señal durante el show, sin posibilidad de detener el evento.',
        'Desarrollé TarimApp para automatizar el cálculo de materiales de escenario del equipo.',
      ],
      en: [
        'More than 1,000 live events: concerts, live streams, conferences and parties, with peaks of up to 20 events a week. Live sound engineer for El Reja.',
        'Setting up local networks (IP addressing, DHCP, switches, Wi-Fi) to control Behringer X32/XAir and Midas M32 digital consoles from tablets.',
        'Connecting digital consoles and stageboxes over AES50, and streaming video over the network with NDI. Running vMix and live streams.',
        'Diagnosing and fixing hardware, network and signal failures during the show, with no option to stop the event.',
        'Built TarimApp to automate the team’s stage material calculations.',
      ],
    },
    tags: ['Behringer X32/XAir', 'Midas M32', 'AES50', 'NDI', 'vMix'],
  },
  {
    role: { es: 'Producción técnica de eventos', en: 'Technical Event Production' },
    org: { es: 'Freelance', en: 'Freelance' },
    start: 2022,
    end: null,
    highlights: {
      es: [
        'Servicios técnicos para clientes propios, con gestión autónoma de tiempos, presupuestos y relación con el cliente.',
      ],
      en: [
        'Technical services for my own clients, independently managing schedules, budgets and client relationships.',
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Formación
// ---------------------------------------------------------------------------

export interface EducationItem {
  title: Localized;
  institution: Localized;
  status?: Localized;
  detail?: Localized;
}

export const education: EducationItem[] = [
  {
    title: { es: 'Ingeniería en Informática', en: 'Computer Engineering' },
    institution: {
      es: 'Universidad Católica del Uruguay',
      en: 'Universidad Católica del Uruguay',
    },
    status: { es: '3.er año, en curso', en: '3rd year, in progress' },
    detail: {
      es: 'Cursos de redes de computadoras, sistemas operativos y bases de datos.',
      en: 'Coursework in computer networks, operating systems and databases.',
    },
  },
  {
    title: {
      es: 'Técnico en Sonido y Producción Musical',
      en: 'Sound and Music Production Technician',
    },
    institution: {
      es: 'Instituto de Música y Sonido "La Zapada"',
      en: 'Instituto de Música y Sonido "La Zapada"',
    },
  },
];

// ---------------------------------------------------------------------------
// Skills e idiomas
// ---------------------------------------------------------------------------

export interface SkillGroup {
  label: Localized;
  /** Un array si los nombres son iguales en los dos idiomas; si no, uno por idioma. */
  items: string[] | Localized<string[]>;
}

export const skills: SkillGroup[] = [
  {
    label: { es: 'Lenguajes', en: 'Programming' },
    items: ['C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
  },
  {
    label: { es: 'Frameworks', en: 'Frameworks' },
    items: ['.NET 8', 'React', 'React Native (Expo)', 'Electron'],
  },
  {
    label: { es: 'Redes', en: 'Networking' },
    items: ['TCP/IP', 'Subnetting', 'DHCP', 'DNS', 'Switching', 'Wi-Fi', 'AES50', 'NDI'],
  },
  {
    label: { es: 'Sistemas', en: 'Systems' },
    items: ['Linux (Ubuntu)', 'Windows 11', 'Git', 'GitHub', 'vMix'],
  },
  {
    label: { es: 'Bases de datos', en: 'Databases' },
    items: {
      es: ['Modelado entidad-relación', 'Normalización', 'Consultas SQL'],
      en: ['Entity-relationship modeling', 'Normalization', 'SQL queries'],
    },
  },
  {
    label: { es: 'Fundamentos', en: 'Fundamentals' },
    items: {
      es: ['POO', 'Estructuras de datos y algoritmos', 'APIs REST'],
      en: ['OOP', 'Data structures & algorithms', 'REST APIs'],
    },
  },
];

/** Devuelve los ítems de un grupo de skills en el idioma pedido. */
export function skillItems(group: SkillGroup, lang: Lang): string[] {
  return Array.isArray(group.items) ? group.items : group.items[lang];
}

export interface SpokenLanguage {
  name: Localized;
  level: Localized;
}

export const spokenLanguages: SpokenLanguage[] = [
  {
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    name: { es: 'Inglés', en: 'English' },
    level: { es: 'B1 (comprensión lectora B2)', en: 'B1 (B2 reading comprehension)' },
  },
];
