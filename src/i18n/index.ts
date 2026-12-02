import en from './en';
import pt from './pt';

export type Lang = 'en' | 'pt';
export type Dictionary = typeof en;

/** O site é uma página única: um endereço por idioma. */
export const pages = {
  home: { en: '/', pt: '/pt/' },
} as const;

export type PageKey = keyof typeof pages;

/** Seções da página, na ordem do menu. O id é o mesmo nos dois idiomas. */
export const sections = ['material', 'artisans', 'collection', 'wholesale', 'about'] as const;
export type SectionKey = (typeof sections)[number];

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
