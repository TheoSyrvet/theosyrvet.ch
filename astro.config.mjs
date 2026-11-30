import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://theosyrvet.ch',
  markdown: {
    shikiConfig: { theme: 'poimandres' },
  },
  build: {
    // Le style est inclus dans chaque page. Sans cela, une page encore en cache
    // peut réclamer un fichier CSS supprimé par la publication suivante et
    // s'afficher sans aucune mise en forme.
    inlineStylesheets: 'always',
  },
});
