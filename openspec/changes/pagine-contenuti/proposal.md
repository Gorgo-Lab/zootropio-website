## Why

Le quattro pagine contengono solo testo segnaposto. Ai genitori servono contenuti veri da
leggere: cosa faranno i bambini, cosa portare, cos'è uno zootropio, chi organizza. Questa
change scrive una prima versione completa dei testi, che poi verrà sostituita con quella
definitiva. Le parti non verificate vanno marcate in modo esplicito, così non vengono
pubblicate per sbaglio come fatti.

## What Changes

- Testi completi in `src/content/pages/` per home, come l'abbiamo costruito, storia e chi
  siamo, scritti per i genitori: tono caldo, frasi brevi, leggibili da smartphone.
- Marcatore `<!-- DA VERIFICARE: … -->` (commento HTML, non visibile sul sito) accanto a ogni
  affermazione non verificata: dettagli della costruzione, informazioni su Gorgo Lab, logistica
  del workshop.
- Plugin locale per Sätteri (il processore Markdown di Astro 7) che toglie i commenti HTML
  dall'output del Markdown: Astro altrimenti li pubblica.
- `src/data/site.yaml`: descrizioni degli organizzatori e social aggiornati con le informazioni
  pubbliche verificate su Visioni d'Arte ETS. I dati dell'evento restano mock.
- Stili tipografici per gli elementi Markdown usati nei testi (liste, citazioni, titoli di
  sezione), con i soli token esistenti.
- `AGENTS.md`: convenzione del marcatore `DA VERIFICARE`.

Fuori scope: immagini e foto (arriveranno con la grafica), animazione dello zootropio, nuovi
campi dati, deploy.

## Capabilities

### New Capabilities

- `contenuti-pagine`: contenuto minimo di ogni pagina rivolto ai genitori e marcatura delle
  affermazioni non verificate.

### Modified Capabilities

Nessuna: struttura, route e caricamento delle pagine (`pagine-contenuto`) non cambiano.

## Impact

- Modificati: `src/content/pages/*.md`, `src/data/site.yaml`, `src/styles/global.css`,
  `AGENTS.md`.
- Nuovo: `src/lib/strip-comments.mjs`; modificati `astro.config.mjs` e `package.json`
  (`@astrojs/markdown-satteri` dichiarato esplicitamente: è già una dipendenza di `astro`).
- Nessuna modifica a schema, componenti o route.
