// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { stripComments } from './src/lib/strip-comments.mjs';

// https://astro.build/config
export default defineConfig({
  // URL pubblico del sito (es. https://zootropio.example.org): abilita canonical, og:url e
  // og:image assoluti. In sviluppo resta non impostato.
  site: process.env.SITE_URL || undefined,
  markdown: {
    // I commenti nei file Markdown (es. <!-- DA VERIFICARE -->) non devono finire nel sito.
    processor: satteri({ hastPlugins: [stripComments] }),
  },
  server: {
    // Solo loopback IPv4: il sito si raggiunge dal Mac via tunnel SSH, mai esposto su 0.0.0.0.
    host: '127.0.0.1',
    port: Number(process.env.ASTRO_PORT ?? 4321),
  },
});
