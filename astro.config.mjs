// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  server: {
    // Solo loopback IPv4: il sito si raggiunge dal Mac via tunnel SSH, mai esposto su 0.0.0.0.
    host: '127.0.0.1',
    port: Number(process.env.ASTRO_PORT ?? 4321),
  },
});
