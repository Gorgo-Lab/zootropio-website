import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** URL assoluto con protocollo http(s): evita `javascript:` e simili negli href. */
const httpUrl = z.url({ protocol: /^https?$/, error: 'deve essere un URL http(s) valido' });

const dataIso = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'deve essere nel formato AAAA-MM-GG')
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }, 'non è una data esistente');

const orario = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'deve essere nel formato HH:MM');

const percorso = z
  .string()
  .regex(/^\/([a-z0-9-]+\/)*$/, 'deve iniziare e finire con "/" (es. /storia/)');

const site = defineCollection({
  loader: file('src/data/site.yaml'),
  schema: z.object({
    bozza: z.boolean(),
    sito: z.object({
      nome: z.string().min(1),
      descrizione: z.string().min(1),
      lingua: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, 'deve essere un codice lingua (es. it)'),
    }),
    evento: z.object({
      titolo: z.string().min(1),
      data: dataIso,
      ora_inizio: orario,
      ora_fine: orario,
      luogo: z.object({ nome: z.string().min(1), indirizzo: z.string().min(1) }),
      eta: z.string().min(1),
      costo: z.string().min(1),
      prenotazione: z.object({ testo: z.string().min(1), url: httpUrl.optional() }),
      note: z.string().min(1).optional(),
    }),
    organizzatori: z
      .array(z.object({ nome: z.string().min(1), descrizione: z.string().min(1), url: httpUrl }))
      .min(1),
    contatti: z.object({
      email: z.email({ error: 'deve essere un indirizzo email valido' }),
      telefono: z.string().regex(/^\+?[\d\s]{6,}$/, 'solo cifre, spazi e + iniziale').optional(),
      social: z.array(z.object({ etichetta: z.string().min(1), url: httpUrl })).default([]),
    }),
    seo: z
      .object({
        immagine: z
          .string()
          .startsWith('/', 'deve essere un percorso in public/ (es. /og.png)')
          .nullish(),
      })
      .default({}),
    navigazione: z.array(z.object({ etichetta: z.string().min(1), percorso })).min(1),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

export const collections = { site, pages };
