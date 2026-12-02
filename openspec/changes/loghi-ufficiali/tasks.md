## 1. File

- [x] 1.1 Copiare in `public/loghi/` i loghi convertiti (`martelab.webp`, `visioni-darte.webp`, `citta-di-gorgonzola.webp`, `ca-busca.svg`)

## 2. Dati e schema

- [x] 2.1 In `src/content.config.ts` aggiungere `logo` facoltativo agli enti (organizzatori, partner, contributo) con regex del percorso ed esistenza del file in `public/`
- [x] 2.2 In `src/data/site.yaml` indicare `logo` per i quattro enti

## 3. Footer

- [x] 3.1 `LogoPlaceholder.astro`: prop `logo` facoltativa che mostra l'immagine ufficiale (alt = nome, lazy) nello spazio del segnaposto
- [x] 3.2 `SiteFooter.astro`: passare `logo` per organizzatori, partner e contributo

## 4. Documentazione

- [x] 4.1 `AGENTS.md`: come aggiungere o sostituire un logo

## 4b. Correzioni da review

- [x] 4.2 Smoke test: ogni `<img>` con `alt` e file locale presente in `dist/`; verificato su una copia alterata di `dist/`
- [x] 4.3 Commenti dello schema riallineati (`logo` ed `ente`); altezza dei loghi (4.5rem) documentata nel design

## 5. Verifica

- [x] 5.1 Build fallita con `logo` inesistente e con URL esterno; poi ripristinare
- [x] 5.2 Screenshot del footer a 375px e 1280px con Playwright in Docker
- [x] 5.3 `npm run build` e `npm run test:dist` senza errori
- [x] 5.4 `npm run check` senza errori né warning
- [x] 5.5 Rimuovere `tmp/` (zip dei loghi) dal repo di lavoro
