import { existsSync } from 'node:fs';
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

const turno = z.object({ inizio: orario, fine: orario });

const sessione = z
  .object({
    data: dataIso,
    turni: z.array(turno).min(1).optional(),
    orario: z.string().min(1).optional(),
    luogo: z.object({ nome: z.string().min(1), indirizzo: z.string().min(1).optional() }),
    /** true se ci si può già iscrivere a questa data (compare nel dialog di iscrizione). */
    iscrizioni_aperte: z.boolean().default(false),
  })
  .superRefine((s, ctx) => {
    if ((s.turni === undefined) === (s.orario === undefined)) {
      ctx.addIssue({
        code: 'custom',
        message: 'indicare "turni" oppure "orario" (esattamente uno dei due)',
      });
      return;
    }
    s.turni?.forEach((t, i) => {
      const precedente = s.turni?.[i - 1];
      if (t.fine <= t.inizio) {
        ctx.addIssue({ code: 'custom', path: ['turni', i], message: '"fine" deve essere dopo "inizio"' });
      } else if (precedente && t.inizio < precedente.fine) {
        ctx.addIssue({
          code: 'custom',
          path: ['turni', i],
          message: 'i turni devono essere in ordine e non sovrapposti',
        });
      }
    });
  });

/** Logo di un ente: file in public/loghi/ che deve esistere (la build parte dalla root). */
const logo = z
  .string()
  .regex(/^\/loghi\/[\w.-]+\.(svg|webp|png)$/, 'deve essere un file in /loghi/ (svg, webp o png)')
  .refine((percorso) => existsSync(`public${percorso}`), 'file non trovato in public/loghi/');

/** Ente citato nel sito (organizzatori, ospitanti, contributo): URL e logo facoltativi. */
const ente = z.object({ nome: z.string().min(1), url: httpUrl.optional(), logo: logo.optional() });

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
      sessioni: z
        .array(sessione)
        .min(1)
        .superRefine((lista, ctx) => {
          lista.forEach((s, i) => {
            const precedente = lista[i - 1];
            if (precedente && s.data <= precedente.data) {
              ctx.addIssue({
                code: 'custom',
                path: [i, 'data'],
                message: 'le sessioni devono essere in ordine di data crescente, senza date ripetute',
              });
            }
          });
        }),
      eta: z.string().min(1),
      costo: z.string().min(1),
      posti: z.string().min(1).optional(),
      prenotazione: z.object({
        testo: z.string().min(1),
        url: httpUrl.optional(),
        /** Etichetta del pulsante che apre il dialog di iscrizione. */
        pulsante: z.string().min(1),
        /** Oggetto dell'email di iscrizione (link "Scrivi l'email"). */
        oggetto: z.string().min(1),
      })
      // Senza un link di prenotazione, l'email deve comparire in chiaro nel testo.
      .refine((p) => p.url !== undefined || p.testo.includes('{email}'), {
        path: ['testo'],
        message: 'senza "url" il testo deve contenere {email}, che mostra l\'indirizzo in chiaro',
      }),
      note: z.string().min(1).optional(),
    }),
    organizzatori: z
      .array(ente.extend({ descrizione: z.string().min(1) }))
      .min(1),
    /** Enti che ospitano l'evento (footer: "Ospitato da"). */
    ospitanti: z.array(ente).default([]),
    contributo: z.array(ente).default([]),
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
    // strict: una chiave non prevista (refuso o campo rinominato, es. "partner") blocca la build.
  }).strict(),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

export const collections = { site, pages };
