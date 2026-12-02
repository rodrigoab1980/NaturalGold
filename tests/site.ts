export const BASE = '/NaturalGold';

/** Página única: um endereço por idioma. */
export const PAGES = [{ key: 'home', en: '/', pt: '/pt/' }] as const;

export const ALL_PATHS = PAGES.flatMap((page) => [page.en, page.pt]);

/** Seções com link no menu. */
export const SECTIONS = ['material', 'artisans', 'collection', 'wholesale', 'about'] as const;

/** Endereços da versão antiga de cinco páginas, que não devem mais existir. */
export const REMOVED_PATHS = [
  '/golden-grass/',
  '/collection/',
  '/about/',
  '/wholesale/',
  '/pt/capim-dourado/',
  '/pt/colecao/',
  '/pt/sobre/',
  '/pt/atacado/',
];
