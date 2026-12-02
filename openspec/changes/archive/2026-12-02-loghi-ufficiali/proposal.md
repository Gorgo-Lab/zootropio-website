## Why

Gli organizzatori hanno fornito i loghi ufficiali di Martelab, Visioni d'Arte ETS, Ca' Busca e
Città di Gorgonzola. Il footer mostra ancora segnaposto neutri: vanno sostituiti con i loghi
veri, mantenendo dimensione e posizione attuali, che funzionano bene.

## What Changes

- Loghi ottimizzati in `public/loghi/`: i tre PNG (già trasparenti) ritagliati sul contenuto e
  convertiti in WebP alti 160 px; il PDF vettoriale di Ca' Busca convertito in SVG ritagliato.
- Nuovo campo facoltativo `logo` negli enti di `src/data/site.yaml` (organizzatori, partner,
  contributo): percorso di un file in `public/loghi/`, validato a build time (il file deve
  esistere).
- Footer: con `logo` mostra l'immagine (con `alt` = nome dell'ente) nello stesso spazio del
  segnaposto; senza `logo` resta il segnaposto.

Fuori scope: altri dati reali (contatti, età, costo, prenotazione).

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `identita-visiva`: i loghi del footer sono quelli ufficiali quando indicati nel file dati, con
  il segnaposto come fallback.
- `dati-sito`: campo facoltativo `logo` negli enti, con verifica dell'esistenza del file.
- `deploy-sito`: lo smoke test verifica che ogni `<img>` abbia `alt` e un file locale presente.

## Impact

- Nuovi: `public/loghi/martelab.webp`, `visioni-darte.webp`, `citta-di-gorgonzola.webp`,
  `ca-busca.svg`.
- Modificati: `src/content.config.ts`, `src/data/site.yaml`, `src/components/SiteFooter.astro`,
  `src/components/LogoPlaceholder.astro`, `scripts/smoke-test.mjs`, `AGENTS.md`.
- Nessuna dipendenza npm nuova (la conversione è stata fatta una tantum con strumenti esterni
  al repo).
