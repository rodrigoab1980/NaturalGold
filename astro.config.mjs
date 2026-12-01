import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço de publicação. Ao comprar o domínio próprio, troque `site`
// pelo novo endereço e `base` por '/'. Todos os links internos usam essa configuração.
export default defineConfig({
  site: 'https://rodrigoab1980.github.io',
  base: '/NaturalGold',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
