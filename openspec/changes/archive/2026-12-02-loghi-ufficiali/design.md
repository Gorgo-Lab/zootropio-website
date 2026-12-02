## Context

Il footer (`SiteFooter.astro`) mostra una fascia di `LogoPlaceholder` (forma 3.5rem + nome) per
organizzatori, partner e contributo. Gli enti stanno in `src/data/site.yaml`, validati dallo
schema in `src/content.config.ts`. I file forniti: tre PNG RGBA con sfondo già trasparente
(Martelab 3000×1360, Visioni d'Arte 1074×598, Città di Gorgonzola 1137×1421) e un PDF
vettoriale (Ca' Busca).

## Goals / Non-Goals

**Goals:** loghi nitidi e leggeri nello stesso spazio dei segnaposto; un dato in più nel file
dati, validato.

**Non-Goals:** pipeline di ottimizzazione immagini nel build (`astro:assets`), loghi altrove.

## Decisions

### 1. Conversione una tantum, file pronti in `public/loghi/`
- PNG: ritaglio sul canale alfa, altezza 160 px (oltre 2× l'altezza mostrata, 4.5rem), WebP;
  per ogni logo si tiene il più leggero tra lossless e lossy q88 (Martelab 15,6 KB, Visioni
  d'Arte 22,4 KB, Città di Gorgonzola 11,2 KB).
- PDF: PyMuPDF, ritaglio sull'area disegnata, SVG con testo convertito in tracciati (7,2 KB),
  verificato senza script né riferimenti esterni.
Lo script di conversione non entra nel repo: è un'operazione una tantum e aggiungerebbe
dipendenze Python a un progetto Node.
Alternativa scartata: `astro:assets` con `<Image>`. Ottimizzerebbe a build time, ma richiede il
servizio immagini (sharp) e sposta i file in `src/`, per quattro immagini statiche.

### 2. Campo `logo` validato nello schema
`logo` facoltativo sugli enti: regex `^/loghi/[\w.-]+\.(svg|webp|png)$` e `refine` con
`existsSync('public' + percorso)`. Un logo rinominato o mancante blocca la build invece di dare
un'immagine rotta in produzione.

### 3. Footer
`LogoPlaceholder` riceve una prop `logo` facoltativa: con il logo mostra
`<img src alt={nome} loading="lazy" decoding="async">` alto 4.5rem, cioè lo spazio che il
segnaposto occupava con forma (3.5rem) e nome, con larghezza automatica (massimo 10rem) e
`object-fit: contain` (valori verificati con gli screenshot a 375 e 1280px); il nome sotto non viene ripetuto, perché è nel logo e
nell'`alt`. Senza logo resta il segnaposto attuale. Le dimensioni intrinseche non sono passate
all'`<img>`: il footer è in fondo alla pagina e un piccolo spostamento al caricamento è
irrilevante.

## Risks / Trade-offs

- [Loghi neri su carta crema (Visioni d'Arte, Ca' Busca)] → contrasto alto, nessun problema.
- [Logo della Città di Gorgonzola: uso dello stemma] → fornito dagli organizzatori come
  contributo dell'ente, come nella locandina.
