## Context

Il sito ha già una grafica separata in token (`tokens.css`), stili globali di base e stili
scoped nei componenti. Lo zootropio attuale (`Zootropio.astro`) è un SVG di 240×200 largo al
massimo 16rem, con tamburo rosso. La locandina ufficiale (carta ritagliata, rosso, verde, oro,
tamburo nero, renna con sciarpa rossa) è il riferimento. Vincoli invariati: niente JavaScript,
niente risorse esterne, accessibilità AA, `prefers-reduced-motion`, pausa dell'animazione.

## Goals / Non-Goals

**Goals:** identità riconoscibile come la locandina ma più pulita (niente texture
fotografiche); uno zootropio d'impatto che resti leggero; pagine e contenuti invariati.

**Non-Goals:** loghi ufficiali, foto, dark mode, animazioni fuori dalla home.

## Decisions

### 1. Palette (token)
| Token | Valore | Uso |
|---|---|---|
| `--color-bg` | `#F4EADB` | carta crema, sfondo pagina |
| `--color-surface` | `#FBF6EE` | schede, header, footer |
| `--color-text` | `#1E1E1E` | inchiostro |
| `--color-text-muted` | `#4F4A44` | testo secondario |
| `--color-primary` | `#B3202A` | rosso feltro: link, etichetta del titolo |
| `--color-accent` | `#2E6B3F` | verde abete: etichette di sezione |
| `--color-highlight` | `#F2B531` | oro: solo stella e decorazioni |
| `--color-drum` | `#1B1B1B` | tamburo dello zootropio |
| `--color-wood` | `#C9925A` | perno e base |
I contrasti si verificano con uno script (task di verifica): testo e testo secondario su
sfondo e superfici, bianco su rosso e su verde, rosso su sfondo e superfici.

### 2. Font: Fredoka variabile, solo titoli
File `latin-wght-normal.woff2` di Fredoka (Fontsource, OFL; circa 30 KB) copiato in
`public/fonts/fredoka-latin-wght.woff2` con `OFL.txt`. `@font-face` in `tokens.css` con
`font-display: swap` e `unicode-range` latino; `<link rel="preload" as="font" crossorigin>` nel
layout. Il testo resta in font di sistema: zero costo e massima leggibilità.
Alternative scartate: Google Fonts (risorsa esterna), pacchetto npm `@fontsource` (dipendenza
per un solo file).

### 3. Etichette strappate con `clip-path`
Classe globale `.label-torn` con `clip-path: polygon(...)` a dentini irregolari su tutti e
quattro i lati, padding generoso e leggera rotazione (`rotate(-1.5deg)`). Applicata a `h1` e
`main h2` tramite selettori in `global.css`, così i Markdown non cambiano. Su `h2` lunghi
l'etichetta va a capo con il testo (`display: inline` + `box-decoration-break: clone` non è
compatibile con `clip-path`: si usa `display: inline-block` con `max-width: 100%`).

### 4. Hero e zootropio protagonista
`Hero.astro` contiene, come la locandina, `<h1>` con `sito.nome` ("Zootropio di Natale",
etichetta rossa), il sottotitolo `evento.titolo` ("Laboratorio creativo di animazione",
etichetta verde, `<p>`), una frase di presentazione (`sito.descrizione`, la stessa della meta
description: in apertura spiega in una riga di cosa si tratta) e `<Zootropio />`. Grid: una colonna sotto 48rem; da 48rem in su due
colonne (testo 5fr, zootropio 7fr). L'`<h1>` della home si sposta nell'hero (resta uno solo);
il `title` di `home.md` resta usato per `<title>`. Per non ripetere `evento.titolo`, il
riquadro dell'evento si intitola "Quando e dove" (etichetta d'interfaccia nel componente, come
"Per chi" e "Costo").

Zootropio, `viewBox` 0 0 640 440, vista di tre quarti come nella locandina:
- **Interno posteriore**: ellisse superiore aperta; la parete interna posteriore è una fascia
  crema (clip a forma di semi-anello) con una striscia di 12 fotogrammi della renna disegnati
  una volta e riusati con `<use>` (4 pose ripetute 3 volte, a partire da x=-20). Scorre verso
  sinistra di **4 fotogrammi** (un periodo intero delle pose) alla stessa velocità angolare
  delle fessure: il loop è continuo. Con uno scorrimento di un solo fotogramma la posa
  visibile cambierebbe al riavvio e la striscia scatterebbe. Verificato confrontando i pixel a
  inizio e fine ciclo.
- **Parete frontale**: fascia nera curva (path con bordi ellittici) con fessure che scorrono
  verso destra di un passo in loop, sfumatura laterale per la rotondità.
- **Finestra animata**: in una fessura centrale "allargata" (oblò sulla parete frontale) la
  renna corre a 4 fotogrammi con `steps(4)`: le 4 pose sono sovrapposte e si alternano con
  `opacity` sfasata (un keyframe per posa, `animation-delay` di un quarto di ciclo).
- **Contorno**: perno e base in legno, ombra, stella cometa dorata con scintillio (`scale` +
  `opacity`), freccia bianca "a gesso" sulla parete frontale.
- Riuso con `<symbol>`/`<use>` per tenere il peso sotto i 16 KB.

La renna è un disegno al tratto (stroke inchiostro, sciarpa rossa piena), stilizzato e originale,
non ricalcato dalla locandina. Pausa (checkbox) e `prefers-reduced-motion` come oggi, estesi a
tutti gli elementi animati con un'unica regola sul contenitore.

### 5. Schede dell'evento
`EventInfo.astro`: ogni sessione è una scheda `--color-surface` con ombra leggera e lieve
inclinazione alternata (senza bordo irregolare: le schede restano più pulite e leggibili), icone
inline (`<svg aria-hidden>` 20px) per calendario, orologio e luogo.
Grid `auto-fit, minmax(16rem, 1fr)`. Età, costo e prenotazione restano sotto, in un `<dl>`.

### 6. Loghi segnaposto
`LogoPlaceholder.astro` (prop `nome`, `forma`): cerchio, quadrato o esagono neutro in
`--color-text-muted` con le iniziali, e il nome sotto. Nessun richiamo ai marchi reali. Il
footer mostra la fascia per organizzatori, partner e contributo, con l'etichetta "Con il
contributo di" sopra gli enti di contributo, come nella locandina. Quando arriveranno i file
ufficiali basterà aggiungere un campo `logo` ai dati.

### 7. Pagina 404
`src/pages/404.astro` con il layout comune, `<h1>` a etichetta, testo breve e link alla home.
`BaseLayout` riceve una prop `indicizzabile` (default `true`): con `false` mette sempre
`noindex` e omette canonical e `og:url`. Lo smoke test tratta `404.html` di conseguenza.

### 8. Header
Header essenziale su carta: nome del sito in Fredoka rosso, navigazione con sottolineatura
verde per la pagina corrente. Niente sfondo pieno.

## Risks / Trade-offs

- [La renna disegnata a mano in SVG può risultare goffa] → disegno semplice al tratto, 4 pose
  chiare (gambe raccolte, distese, ecc.); verifica visiva con screenshot.
- [Peso del componente] → `<use>`, coordinate intere; misurato su `dist/` dopo la review:
  13,3 KB (markup 9,8 KB con gli attributi di Astro, CSS 3,8 KB), sotto il limite di 16 KB.
- [Loghi letti due volte dagli screen reader (fascia segnaposto più elenco testuale)] →
  accettato finché i loghi sono segnaposto; con i loghi ufficiali si valuterà di togliere la
  ripetizione.
- [Percorsi assoluti (`/fonts/`, `/`)] → corretti perché il sito è su dominio radice
  (`zootropio.gorgolab.it`); su un sottopercorso servirebbe `base` in Astro.
- [`clip-path` su testo lungo] → solo su titoli; verifica a 320px.
- [Font aggiuntivo da 30 KB] → solo titoli, `swap` e preload: nessun testo invisibile.
