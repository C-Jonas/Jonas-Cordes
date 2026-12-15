// @ts-check
import { defineConfig } from 'astro/config';

// The site is served by GitHub Pages at https://c-jonas.github.io/Jonas-Cordes/
// If you later move to your own domain, change `site` and remove `base`.
export default defineConfig({
  site: 'https://c-jonas.github.io',
  base: '/Jonas-Cordes',
  trailingSlash: 'ignore',
});
