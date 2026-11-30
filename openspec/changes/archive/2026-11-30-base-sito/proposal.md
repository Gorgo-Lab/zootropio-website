## Why

Il repo contiene solo lo scaffold minimale di Astro. Prima di scrivere i contenuti, costruire
l'animazione e applicare la grafica serve uno scheletro stabile, con un punto unico per le
informazioni dell'evento e i testi delle pagine in Markdown. Così chi gestisce i contenuti li
aggiorna senza toccare il codice, e la grafica definitiva si può sostituire in blocco. L'evento è
il 19 dicembre 2026: questa base deve arrivare presto.

## What Changes

- Nuovo file dati unico `src/data/site.yaml` con tutte le informazioni e i metadati del sito
  (identità del sito, evento, organizzatori, contatti, SEO, navigazione), compilato con valori
  mock chiaramente riconoscibili, e validato da uno schema a build time: un dato mancante o
  malformato fa fallire la build.
- Nuova content collection `pages`: un file Markdown per pagina in `src/content/pages/`
  (`home`, `come-lo-abbiamo-costruito`, `storia`, `chi-siamo`) con frontmatter validato e
  corpo segnaposto.
- Layout base unico: `<head>` con meta SEO/Open Graph, header con navigazione, contenuto,
  footer con organizzatori e contatti.
- Route: home (`/`) con il testo della pagina `home` e un riquadro informativo sull'evento
  generato dai dati; le altre tre pagine raggiungibili ai rispettivi percorsi.
- CSS globale senza framework con design token (custom properties) in un file separato,
  mobile first, senza font o risorse esterne.
- Rimozione della pagina di benvenuto dello scaffold e aggiornamento della sezione
  "Struttura" di `AGENTS.md`.

Fuori scope: testi definitivi (change `pagine-contenuti`), animazione dello zootropio (change
`zootropio-animato`), deploy, grafica definitiva.

## Capabilities

### New Capabilities

- `dati-sito`: file unico con informazioni e metadati del sito, schema validato, valori mock
  segnalati, unica fonte per tutti i dati mostrati nelle pagine.
- `pagine-contenuto`: pagine del sito scritte in Markdown, una per pagina, con relative route
  e riquadro informativo sull'evento in home.
- `layout-sito`: layout comune (head SEO/OG, navigazione, footer), stili globali basati su
  design token, accessibilità e assenza di risorse esterne.

### Modified Capabilities

Nessuna (non esistono ancora spec).

## Impact

- Nuovi file: `src/data/site.yaml`, `src/content.config.ts`, `src/content/pages/*.md`,
  `src/layouts/`, `src/components/`, `src/styles/`, `src/lib/` (helper per i dati), route in
  `src/pages/`.
- Modificati: `src/pages/index.astro`, `AGENTS.md`.
- Nessuna nuova dipendenza npm: schema e loader vengono da `astro` (`astro/zod`,
  `astro/loaders`).
