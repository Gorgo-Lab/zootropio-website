## 1. Dati del sito

- [ ] 1.1 Creare `src/data/site.yaml` con chiave radice `site:`, flag `bozza: true` e tutte le sezioni della spec `dati-sito` (sito, evento, organizzatori Gorgo Lab e Visioni d'Arte ETS, contatti, seo, navigazione), con valori mock marcati `# MOCK` e commenti che spiegano ogni sezione
- [ ] 1.2 Creare `src/content.config.ts` con la collection `site` (loader `file()`, schema `astro/zod` (zod 4): regex/refine per data `AAAA-MM-GG` esistente e orari `HH:MM`, `z.email()`, `z.url({ protocol: /^https?$/ })` per tutti gli URL, percorsi di navigazione che iniziano e finiscono con `/`)
- [ ] 1.3 Creare `src/lib/site.ts` con `getSite()` tipizzato che lancia un errore esplicito se l'entry `site` manca
- [ ] 1.4 Creare `src/lib/format.ts` con la formattazione italiana estesa della data in UTC e dell'intervallo orario

## 2. Pagine Markdown

- [ ] 2.1 Aggiungere a `src/content.config.ts` la collection `pages` (loader `glob` su `src/content/pages/*.md`, schema `title` e `description` obbligatori)
- [ ] 2.2 Creare `home.md`, `come-lo-abbiamo-costruito.md`, `storia.md`, `chi-siamo.md` con frontmatter valido e un breve corpo segnaposto

## 3. Stili

- [ ] 3.1 Creare `src/styles/tokens.css` con le custom properties (colori con contrasto AA, font di sistema, scala tipografica fluida, spaziature, raggi, larghezza massima)
- [ ] 3.2 Creare `src/styles/global.css` (reset leggero, tipografia, link, focus visibile, skip link, `.visually-hidden`) usando solo token

## 4. Layout e componenti

- [ ] 4.1 Aggiungere `site: process.env.SITE_URL || undefined` in `astro.config.mjs`
- [ ] 4.2 Creare `src/components/DraftNotice.astro` (avviso "Informazioni provvisorie")
- [ ] 4.3 Creare `src/components/SiteHeader.astro` con nome del sito e navigazione dai dati, `aria-current="page"` sulla voce corrente (slash finale normalizzato)
- [ ] 4.4 Creare `src/components/SiteFooter.astro` con organizzatori e contatti (link `tel:` con il numero privo di spazi, `mailto:` per l'email); link esterni con indicazione per screen reader
- [ ] 4.5 Creare `src/layouts/BaseLayout.astro`: `lang`, title "<pagina> · <sito>", description, Open Graph, canonical/`og:url`/`og:image` solo con `Astro.site`, `noindex` e avviso con `bozza: true`, skip link, header/main/footer, import degli stili globali, favicon esistenti (`/favicon.svg`, `/favicon.ico`) e `<meta name="viewport" content="width=device-width, initial-scale=1">`
- [ ] 4.6 Creare `src/components/EventInfo.astro` con il riquadro dell'evento (`<time datetime>`, orario, luogo, età, costo, prenotazione con link facoltativo)

## 5. Route

- [ ] 5.1 Riscrivere `src/pages/index.astro`: layout con dati di `home`, `EventInfo` e corpo Markdown renderizzato
- [ ] 5.2 Creare `src/pages/[slug].astro` con `getStaticPaths()` su tutte le pagine tranne `home`
- [ ] 5.3 In `getStaticPaths()` di `[slug].astro`, far fallire la build se una voce di `navigazione` punta a un percorso che non corrisponde a `/` né a una pagina esistente

## 6. Documentazione

- [ ] 6.1 Aggiornare la sezione "Struttura" di `AGENTS.md` (dati, contenuti, layout, componenti, stili, lib, variabile `SITE_URL`) e indicare come modificare dati e testi

## 7. Verifica

- [ ] 7.1 Verificare la validazione: build fallita rimuovendo `evento.titolo` e con email non valida, poi ripristinare
- [ ] 7.2 Verificare l'output in `dist/`: le 4 pagine esistono, la data è "sabato 19 dicembre 2026" in `<time datetime="2026-12-19">`, `aria-current` solo sulla voce corrente, avviso + `noindex` presenti, nessuna risorsa esterna, canonical assente senza `SITE_URL` e presente con `SITE_URL=https://esempio.it`
- [ ] 7.3 `npm run build` senza errori
- [ ] 7.4 `npm run check` senza errori né warning
