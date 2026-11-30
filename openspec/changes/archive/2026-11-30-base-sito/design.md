## Context

Il repo contiene lo scaffold `minimal` di Astro 7 (una sola `src/pages/index.astro`, nessun
layout, nessuno stile) con TypeScript strict. Questa change mette le fondamenta su cui si
appoggeranno le change successive (contenuti, animazione, deploy, grafica). Vincoli: nessuna
dipendenza esterna a runtime, nessuna nuova dipendenza npm se evitabile, dati e testi
modificabili senza toccare codice, grafica sostituibile in blocco.

## Goals / Non-Goals

**Goals:**
- Un'unica fonte tipizzata e validata per i dati del sito.
- Testi delle pagine in Markdown con frontmatter validato.
- Layout, navigazione e meta SEO comuni a tutte le pagine.
- Stili separati in token + regole di base, pronti a essere sostituiti.

**Non-Goals:**
- Testi definitivi, animazione dello zootropio, immagini reali, deploy, grafica definitiva.
- Sitemap, RSS, i18n, dark mode.

## Decisions

### 1. Dati in YAML caricati con una content collection `file()`
`src/data/site.yaml` ha una sola chiave radice `site:`; la collection `site` in
`src/content.config.ts` usa `file('src/data/site.yaml')`. Il loader tratta le chiavi radice
di un oggetto come id delle entry, quindi si ottiene un'unica entry con id `site`, validata
con uno schema `astro/zod` (verificato con Astro 7.4: la build legge l'entry correttamente).

Un helper `src/lib/site.ts` espone `getSite()`, che chiama `getEntry('site', 'site')`,
lancia un errore esplicito se l'entry manca e restituisce `data` tipizzato. Così i componenti
non gestiscono `undefined`.

Alternative scartate:
- `src/data/site.ts` con `satisfies`: type safety ottima, ma per chi non sviluppa è più
  scomodo da modificare, e il controllo avviene solo con `astro check`, non in build.
- JSON: niente commenti, quindi niente marcatori `# MOCK`.
- Importare YAML con un plugin Vite: aggiunge una dipendenza senza benefici.

### 2. Date e orari come stringhe validate
`evento.data` resta una stringa `AAAA-MM-GG` (regex nello schema) e gli orari restano
stringhe `HH:MM`; non si usa `z.coerce.date()`. Il YAML trasformerebbe la data in mezzanotte
UTC, e una formattazione nel fuso locale potrebbe mostrare il giorno precedente. La
formattazione in italiano esteso avviene in `src/lib/format.ts` con
`Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', weekday: 'long', … })` su
`new Date(data + 'T00:00:00Z')`, deterministica su qualsiasi macchina di build. Anche la
validazione (regex più verifica che la data esista) avviene nello schema con `refine`.

Astro 7 include zod 4: si usano `z.email()` e `z.url({ protocol: /^https?$/ })` (le forme
`z.string().email()`/`.url()` sono deprecate). Restringere il protocollo evita che un
`javascript:` finisca in un `href`.

### 3. Pagine: collection `pages` con `glob()` e route esplicite
La collection `pages` usa `glob({ pattern: '*.md', base: 'src/content/pages' })`, con schema
`{ title: string, description: string }`. Le route sono esplicite:
- `src/pages/index.astro` → entry `home` + componente `EventInfo`;
- `src/pages/[slug].astro` con `getStaticPaths()` su tutte le entry tranne `home`.

Una route dinamica unica evita tre file quasi identici. Escludere `home` impedisce il
duplicato `/home/`.

### 4. Navigazione dal file dati, non dalle pagine
Le voci di menu (etichetta + percorso) stanno in `site.yaml` (`navigazione`), non nel
frontmatter: l'etichetta del menu è spesso più corta del titolo e l'ordine si governa in un
punto solo. Lo schema verifica che i percorsi inizino e finiscano con `/`; `getStaticPaths()` di
`[slug].astro` verifica che ogni percorso corrisponda a `/` o a una pagina esistente, così un
file rinominato non lascia link rotti nel menu. La voce corrente si
determina confrontando `Astro.url.pathname` con il percorso, normalizzando lo slash finale.

### 5. URL base da variabile d'ambiente
`astro.config.mjs` imposta `site: process.env.SITE_URL || undefined`. Il layout genera
canonical, `og:url` e `og:image` solo se `Astro.site` è definito. L'URL dipende dall'ambiente
(sviluppo vs produzione), quindi non va nel file dati, in linea con le regole del progetto.
`SITE_URL` non viene messo in `mise.toml`: in sviluppo resta non impostato.

### 6. Flag `bozza`
`bozza: true` nel file dati fa mostrare al layout un avviso "Informazioni provvisorie" in cima
alla pagina e aggiunge `noindex`. In questo modo un deploy anticipato con dati mock non viene
scambiato per definitivo né indicizzato.

### 7. Stili: token + base, scoped nei componenti
- `src/styles/tokens.css`: solo custom properties (colori, font stack di sistema, scala
  tipografica fluida con `clamp()`, spaziature, raggi, larghezza massima).
- `src/styles/global.css`: reset leggero, tipografia, link, focus visibile, skip link, utility
  `.visually-hidden`; usa solo token.
- Gli stili dei componenti stanno in `<style>` scoped di Astro e usano solo token.

Entrambi i file globali sono importati dal layout. Font di sistema: zero richieste esterne e
nessun file da servire; la grafica definitiva potrà aggiungere font locali in `public/fonts/`.

### 8. Componenti
`src/layouts/BaseLayout.astro` (props: `title`, `description`), `src/components/SiteHeader.astro`,
`SiteFooter.astro`, `EventInfo.astro`, `DraftNotice.astro`, `ExternalLink.astro` (link esterno
con testo "(sito esterno)" per screen reader, riusato da footer e riquadro evento).
`src/lib/site.ts` espone anche `withTrailingSlash()` per confrontare il percorso corrente con
le voci di menu. Nessun JavaScript lato client.

## Risks / Trade-offs

- [Formato del file `file()` per oggetti: comportamento del loader non documentato in modo
  esplicito per una singola chiave radice] → verificato con Astro 7.4.13; `getSite()`
  fallisce in modo chiaro se l'entry manca, quindi una regressione emerge in build.
- [YAML è sensibile all'indentazione per chi non sviluppa] → schema con messaggi chiari e
  commenti nel file che spiegano ogni sezione.
- [Le verifiche (validazione, menu orfani, risorse esterne, SITE_URL, fusi orari) sono manuali,
  task 7.x] → uno smoke test automatico (build + controlli su `dist/`) arriverà con la change di
  deploy/CI.

## Open Questions

- URL definitivo e piattaforma di hosting: rimandati alla change di deploy, non bloccano
  grazie a `SITE_URL` facoltativo.
