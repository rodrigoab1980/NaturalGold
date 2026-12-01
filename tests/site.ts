export const BASE = '/NaturalGold';

/** As cinco páginas e seus endereços equivalentes em cada idioma. */
export const PAGES = [
  { key: 'home', en: '/', pt: '/pt/' },
  { key: 'goldenGrass', en: '/golden-grass/', pt: '/pt/capim-dourado/' },
  { key: 'collection', en: '/collection/', pt: '/pt/colecao/' },
  { key: 'about', en: '/about/', pt: '/pt/sobre/' },
  { key: 'wholesale', en: '/wholesale/', pt: '/pt/atacado/' },
] as const;

export const ALL_PATHS = PAGES.flatMap((page) => [page.en, page.pt]);
