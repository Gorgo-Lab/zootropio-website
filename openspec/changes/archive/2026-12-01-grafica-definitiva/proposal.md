## Why

Il sito ha una grafica segnaposto. La locandina ufficiale dell'evento definisce un'identità
precisa: carta crema, rosso feltro, verde abete, stella dorata, etichette di carta strappata e
uno zootropio nero con una renna che corre. Il sito deve riconoscersi a colpo d'occhio come
parte dello stesso evento, restando moderno, semplice e leggero. Lo zootropio attuale è una
piccola clipart: deve diventare il protagonista della home, grande e dinamico.

## What Changes

- **Nuova identità visiva** nei token (`src/styles/tokens.css`): palette dalla locandina,
  font dei titoli **Fredoka** (OFL) servito dal sito in `public/fonts/`, testo in font di
  sistema.
- **Titoli come etichette di carta strappata** (bordo irregolare con `clip-path`): titolo
  principale bianco su rosso, titoli di sezione su verde.
- **Hero della home** con lo **zootropio ridisegnato e protagonista**: occupa tutta la
  larghezza su smartphone e metà pagina su desktop accanto al titolo. Tamburo nero con
  fessure in rotazione, striscia interna con fotogrammi di una renna con la sciarpa rossa che
  scorre, renna animata a 4 fotogrammi visibile attraverso le fessure, stella cometa che
  brilla, freccia "a gesso" del verso di rotazione. Solo SVG e CSS; pausa e movimento ridotto
  come oggi.
- **Riquadro dell'evento a schede di carta**, una per sessione, con icone SVG inline
  (calendario, orologio, luogo).
- **Footer** con loghi **segnaposto** (forme neutre con il nome dell'ente), da sostituire con
  i file ufficiali.
- **Pagina 404** nello stesso stile.

Fuori scope: loghi ufficiali e dati reali (arriveranno dopo), JavaScript, immagini raster.

## Capabilities

### New Capabilities

- `identita-visiva`: palette, tipografia, etichette strappate, schede, loghi segnaposto e
  pagina 404.

### Modified Capabilities

- `animazione-zootropio`: illustrazione protagonista nell'hero, con nuovi elementi animati e
  limite di peso aggiornato.
- `deploy-sito`: lo smoke test ammette il font servito dal sito (nessun cambiamento sulle
  risorse esterne) e verifica la pagina 404.

## Impact

- Nuovi: `public/fonts/fredoka-latin-wght.woff2`, `public/fonts/OFL.txt`,
  `src/components/Hero.astro`, `src/components/LogoPlaceholder.astro`, `src/pages/404.astro`.
- Riscritti: `src/components/Zootropio.astro`, `src/styles/tokens.css`,
  `src/styles/global.css`, `src/components/EventInfo.astro`, `src/components/SiteFooter.astro`,
  `src/components/SiteHeader.astro`.
- Modificati: `src/pages/index.astro`, `src/layouts/BaseLayout.astro` (preload del font),
  `scripts/smoke-test.mjs`, `AGENTS.md`.
- Nessuna dipendenza npm nuova.
