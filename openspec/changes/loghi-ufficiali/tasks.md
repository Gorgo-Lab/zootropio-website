## 1. File

- [ ] 1.1 Copiare in `public/loghi/` i loghi convertiti (`martelab.webp`, `visioni-darte.webp`, `citta-di-gorgonzola.webp`, `ca-busca.svg`)

## 2. Dati e schema

- [ ] 2.1 In `src/content.config.ts` aggiungere `logo` facoltativo agli enti (organizzatori, partner, contributo) con regex del percorso ed esistenza del file in `public/`
- [ ] 2.2 In `src/data/site.yaml` indicare `logo` per i quattro enti

## 3. Footer

- [ ] 3.1 `LogoPlaceholder.astro`: prop `logo` facoltativa che mostra l'immagine ufficiale (alt = nome, lazy) nello spazio del segnaposto
- [ ] 3.2 `SiteFooter.astro`: passare `logo` per organizzatori, partner e contributo

## 4. Documentazione

- [ ] 4.1 `AGENTS.md`: come aggiungere o sostituire un logo

## 5. Verifica

- [ ] 5.1 Build fallita con `logo` inesistente e con URL esterno; poi ripristinare
- [ ] 5.2 Screenshot del footer a 375px e 1280px con Playwright in Docker
- [ ] 5.3 `npm run build` e `npm run test:dist` senza errori
- [ ] 5.4 `npm run check` senza errori né warning
- [ ] 5.5 Rimuovere `tmp/` (zip dei loghi) dal repo di lavoro
