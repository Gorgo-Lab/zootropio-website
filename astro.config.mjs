// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // URL pubblico del sito (es. https://zootropio.example.org): abilita canonical, og:url e
  // og:image assoluti. In sviluppo resta non impostato.
  site: process.env.SITE_URL || undefined,
  server: {
    // Solo loopback IPv4: il sito si raggiunge dal Mac via tunnel SSH, mai esposto su 0.0.0.0.
    host: '127.0.0.1',
    port: Number(process.env.ASTRO_PORT ?? 4321),
  },
});
