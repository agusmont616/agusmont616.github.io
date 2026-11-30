import { defaultLang, languages, ui, type Lang, type UIKey } from './ui';

/** Type guard: ¿es este string uno de los idiomas soportados? */
export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/**
 * Normaliza `Astro.currentLocale` (que es `string | undefined`) a un `Lang`.
 * Si por algún motivo no es un idioma soportado, cae al idioma por defecto.
 */
export function toLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

/** Devuelve una función `t()` con las traducciones del idioma dado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key];
  };
}

/** Lista de idiomas, útil para iterar (hreflang, selector de idioma). */
export const allLangs = Object.keys(languages) as Lang[];

/** Etiqueta BCP 47 para el atributo `lang` y `hreflang`. */
export const htmlLang: Record<Lang, string> = {
  es: 'es',
  en: 'en',
};
