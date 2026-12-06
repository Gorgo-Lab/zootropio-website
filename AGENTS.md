# AGENTS.md — zootropio-website

Sito statico Astro dello "Zootropio di Natale" (Martelab Gorgonzola + Visioni d'Arte ETS),
rivolto ai genitori dei bambini del laboratorio (19 dicembre 2026 e 9 gennaio 2027).
Contesto completo, stack e vincoli in `openspec/config.yaml` (campo `context`).

## Ambiente

- Node fissato in `mise.toml` (Node 26 LTS); package manager **npm**. Prima volta:
  `mise install && npm install`.
- Variabili d'ambiente in `mise.toml` `[env]`: `ASTRO_PORT` (porta di dev/preview),
  `ASTRO_TELEMETRY_DISABLED=1`. Override personali in `mise.local.toml` (ignorato da git).
- Devbox remota senza browser: dev server e preview ascoltano **solo su 127.0.0.1**
  (impostato in `astro.config.mjs`). Non usare mai `--host` né `0.0.0.0`. Dal Mac:
  `ssh -L 4321:127.0.0.1:4321 <devbox>`.

## Comandi

| Comando           | Cosa fa                                                        |
| ----------------- | -------------------------------------------------------------- |
| `npm run dev`     | Dev server su `127.0.0.1:$ASTRO_PORT`                          |
| `npm run build`   | Build statica in `dist/`                                       |
| `npm run preview` | Serve `dist/` su `127.0.0.1:$ASTRO_PORT`                       |
| `npm run check`   | Type check di file `.astro`/`.ts` (`astro check`, TS strict)   |
| `npm run test:dist` | Smoke test su `dist/` (pagine, note interne, risorse esterne, canonical, noindex); rispetta `SITE_URL` |

Per lanciare il dev server da agente usa la modalità background:
`npx astro dev --background`, poi `npx astro dev status|logs|stop`.

Prima di ogni commit di implementazione `npm run check`, `npm run build` e `npm run test:dist`
devono passare senza errori: sono gli stessi passi della CI.

## Struttura

```
astro.config.mjs          configurazione Astro (host/porta del server, `site` da SITE_URL)
mise.toml                 versione di Node e variabili d'ambiente
public/                   file statici serviti così come sono (favicon, immagini)
public/fonts/             Fredoka (titoli, woff2) con la licenza OFL.txt
public/loghi/             loghi ufficiali degli enti (footer), referenziati da site.yaml
src/data/site.yaml        TUTTI i dati del sito: evento, organizzatori, contatti, SEO, menu, flag `bozza`
src/content/pages/*.md    testo delle pagine, un file per pagina (frontmatter: title, description)
src/content.config.ts     collection `site` e `pages` con gli schemi di validazione
src/lib/                  helper: getSite() (dati tipizzati), formattazione date/orari, plugin strip-comments
src/layouts/BaseLayout.astro  layout unico: head SEO/OG, avviso bozza, header, main, footer
src/components/           SiteHeader, SiteFooter, EventInfo (schede), DraftNotice, ExternalLink,
                          Hero (apertura della home), Zootropio (illustrazione animata, solo
                          SVG+CSS), LogoPlaceholder (loghi del footer), Iscrizione (pulsante
                          e dialog di iscrizione, Popover API senza JavaScript)
src/styles/tokens.css     design token (palette della locandina, font, spaziature, durate)
src/styles/global.css     stili di base ed etichette di carta strappata (h1, h2), solo token
src/pages/index.astro     home: hero + riquadro evento + pagina `home`
src/pages/[slug].astro    tutte le altre pagine Markdown
src/pages/404.astro       pagina per gli indirizzi inesistenti (mai indicizzata)
scripts/smoke-test.mjs    smoke test della build (solo moduli node:)
.github/workflows/        ci.yml (verifiche su PR e push) e deploy.yml (GitHub Pages da main)
openspec/                 specifiche (specs/) e change in corso/archiviate (changes/)
.claude/                  skill e comandi OpenSpec per Claude Code
```

### Modificare dati e testi

- Dati (date, orari, luogo, contatti, link, menu): solo `src/data/site.yaml`. Lo schema in
  `src/content.config.ts` lo valida a ogni build e indica il campo errato. I valori `# MOCK`
  sono provvisori; a dati definitivi impostare `bozza: false` (toglie avviso e `noindex`).
- Testi: i file in `src/content/pages/`. Una nuova pagina `nome.md` diventa `/nome/`; per
  metterla nel menu aggiungere la voce in `navigazione` (una voce senza pagina fa fallire la
  build).
- Note interne nei testi: `<!-- DA VERIFICARE: motivo -->` accanto alle affermazioni da
  confermare. I commenti HTML del Markdown vengono tolti dall'output da
  `src/lib/strip-comments.mjs` (plugin del processore Markdown Sätteri, in
  `astro.config.mjs`). Elenco dei punti aperti: `grep -rn "DA VERIFICARE" src/content`.
- URL pubblico: variabile d'ambiente `SITE_URL` al momento della build (abilita canonical e
  Open Graph assoluti). Non va nel file dati.
- Iscrizioni: in `site.yaml`, `iscrizioni_aperte: true` su una sessione la mostra nel dialog
  "Iscriviti"; le sessioni senza il flag compaiono come "le iscrizioni apriranno più avanti".
  Testo (`prenotazione.testo`, con `{email}`), etichetta del pulsante (`prenotazione.pulsante`)
  e oggetto dell'email (`prenotazione.oggetto`) sono nel file dati.
- Loghi del footer: file in `public/loghi/` (preferibilmente SVG, altrimenti WebP o PNG con
  sfondo trasparente, ritagliati sul contenuto, alti circa 160 px) e campo `logo` dell'ente in
  `site.yaml` (es. `logo: /loghi/martelab.webp`). La build fallisce se il file non esiste.
  Un ente senza `logo` compare con un segnaposto neutro (`LogoPlaceholder`).

## Convenzioni

- Italiano per contenuti, documentazione, specifiche e messaggi di commit; niente trailer di
  attribuzione nei commit.
- Nessuna dipendenza esterna a runtime (CDN, font remoti, analytics, embed): tutto è servito
  dal sito. Nessuna integrazione Astro o dipendenza npm nuova senza motivarla nella change.
- Contenuti in Markdown, un file per pagina; informazioni e metadati del sito in un unico file
  dedicato. Il codice non contiene testi o dati dell'evento scritti a mano.
- CSS senza framework, con design token (custom properties) separati dalla struttura. La
  grafica si ispira alla locandina dell'evento: carta crema, rosso, verde, oro, etichette
  strappate. Il testo usa i font di sistema, i titoli Fredoka servito dal sito.
- JavaScript solo se indispensabile; animazioni leggere e rispettose di
  `prefers-reduced-motion`.
- HTML semantico, accessibile, mobile first.

## Workflow (OpenSpec)

- `develop` è il branch di default e di integrazione; `main` è per le release.
- CI (`.github/workflows/ci.yml`) su ogni PR e push verso `develop`/`main`: Node da `mise.toml`,
  `npm ci`, check, build, `test:dist`.
- Rilascio: PR `develop` → `main`. Il push su `main` pubblica su GitHub Pages
  (`https://zootropio.gorgolab.it`) con `SITE_URL` dalla variabile di repository omonima.
- Una branch per change, creata da `develop` (`change/<nome-change>`), PR verso `develop`.
- Ciclo: `/opsx:propose` → preflight → `/opsx:apply` → `/naico-review` → `/opsx:archive`.

## Documentazione

- Astro: https://docs.astro.build (routing, componenti, content collections, styling).
