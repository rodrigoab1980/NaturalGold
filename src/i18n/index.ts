import en from './en';
import pt from './pt';

export type Lang = 'en' | 'pt';
export type Dictionary = typeof en;

/** Cada página e seu endereço equivalente em cada idioma. */
export const pages = {
  home: { en: '/', pt: '/pt/' },
  goldenGrass: { en: '/golden-grass/', pt: '/pt/capim-dourado/' },
  collection: { en: '/collection/', pt: '/pt/colecao/' },
  about: { en: '/about/', pt: '/pt/sobre/' },
  wholesale: { en: '/wholesale/', pt: '/pt/atacado/' },
} as const;

export type PageKey = keyof typeof pages;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Aplica o caminho base do site a um caminho interno iniciado por "/". */
export function url(path: string): string {
  return `${base}${path}`;
}

export function pageUrl(page: PageKey, lang: Lang): string {
  return url(pages[page][lang]);
}

export function ui(lang: Lang): Dictionary {
  return lang === 'pt' ? pt : en;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'pt' : 'en';
}
