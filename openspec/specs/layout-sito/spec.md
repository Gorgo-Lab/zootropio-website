# layout-sito Specification

## Purpose
Layout comune (head SEO/Open Graph, navigazione, footer), stili basati su design token, accessibilità di base e assenza di risorse esterne.
## Requirements
### Requirement: Layout comune
Tutte le pagine SHALL usare un unico layout con: `<html lang>` dalla lingua del file dati,
header con nome del sito e navigazione, `<main>` con il contenuto, footer con organizzatori
(nome e, se presente, link), partner e contributo (righe "In collaborazione con" e "Con il
contributo di", solo se le liste non sono vuote) e contatti. Il layout SHALL includere un link
"Salta al contenuto" verso il `<main>`.

#### Scenario: Struttura di una pagina
- **WHEN** si apre una qualsiasi pagina generata
- **THEN** contiene un solo `<header>`, un solo `<main>`, un solo `<footer>` e `lang="it"`

#### Scenario: Ente senza URL
- **WHEN** un organizzatore, partner o ente di contributo non ha `url`
- **THEN** il footer mostra il suo nome come testo semplice, senza link

#### Scenario: Liste vuote
- **WHEN** `partner` è vuoto o assente
- **THEN** il footer non mostra la riga "In collaborazione con"

### Requirement: Navigazione
La navigazione SHALL essere generata dalle voci del file dati, nell'ordine indicato. La voce
della pagina corrente MUST avere `aria-current="page"`. Una voce che punta a un percorso
inesistente MUST far fallire la build.

#### Scenario: Pagina corrente evidenziata
- **WHEN** si apre `/storia/`
- **THEN** solo la voce con percorso `/storia/` ha `aria-current="page"`

#### Scenario: Voce di menu orfana
- **WHEN** `navigazione` contiene il percorso `/galleria/` e non esiste `galleria.md`
- **THEN** `npm run build` fallisce indicando il percorso

### Requirement: Metadati SEO e Open Graph
Ogni pagina SHALL includere `<title>`, meta description, `og:title`, `og:description`,
`og:type`, `og:locale` (`it_IT`). Quando la variabile d'ambiente `SITE_URL` è impostata, ogni
pagina SHALL includere `<link rel="canonical">`, `og:url` e, se configurata, `og:image`, tutti
con URL assoluti; quando non è impostata, MUST ometterli (Open Graph richiede URL assoluti).

#### Scenario: Senza SITE_URL
- **WHEN** si esegue la build senza `SITE_URL`
- **THEN** le pagine non contengono `rel="canonical"`, `og:url` né `og:image`

#### Scenario: Con SITE_URL
- **WHEN** si esegue la build con `SITE_URL=https://esempio.it`
- **THEN** `/storia/` contiene `<link rel="canonical" href="https://esempio.it/storia/">`

### Requirement: Stili con design token
Gli stili SHALL stare in CSS senza framework. Colori, tipografia, spaziature, raggi e larghezza
massima del contenuto SHALL essere definiti come custom properties in un unico file di token
(`src/styles/tokens.css`); gli altri fogli di stile e i componenti MUST usare i token invece
di valori letterali per queste categorie. Il layout SHALL essere mobile first e leggibile da
320px di larghezza senza scroll orizzontale.

#### Scenario: Cambio di palette
- **WHEN** si cambia il colore primario in `src/styles/tokens.css`
- **THEN** il cambiamento si applica a tutto il sito senza modificare altri file

### Requirement: Nessuna risorsa esterna
Le pagine generate MUST NOT caricare risorse da domini esterni (script, fogli di stile, font,
immagini, iframe). I font SHALL essere font di sistema o file serviti dal sito. I link
ipertestuali verso siti esterni sono ammessi.

#### Scenario: Controllo dell'output
- **WHEN** si cercano in `dist/` attributi `src` o `href` di `<script>`, `<link>`, `<img>`,
  `<iframe>` che puntano a `http(s)://`
- **THEN** non se ne trovano, tranne `<link rel="canonical">`

### Requirement: Accessibilità di base
Il sito SHALL avere contrasto testo/sfondo almeno AA, focus visibile su tutti gli elementi
interattivi, e i link esterni generati dai componenti (header, footer, riquadro evento) MUST
essere riconoscibili come tali per gli screen reader. I link scritti nel Markdown sono esclusi
(richiederebbero un plugin di rendering).

#### Scenario: Navigazione da tastiera
- **WHEN** si naviga la pagina con il tasto Tab
- **THEN** il primo elemento focalizzato è "Salta al contenuto" e ogni elemento focalizzato ha
  un indicatore visibile

