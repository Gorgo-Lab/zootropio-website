# pagine-contenuto Specification

## Purpose
Pagine del sito scritte in Markdown (una per pagina), relative route e riquadro informativo sull'evento in home.
## Requirements
### Requirement: Pagine in Markdown
Il testo di ciascuna pagina SHALL stare in un file Markdown dedicato in `src/content/pages/`:
`home.md`, `come-lo-abbiamo-costruito.md`, `storia.md`, `chi-siamo.md`. Il frontmatter SHALL
contenere `title` e `description` obbligatori ed è validato a build time; un frontmatter non
valido MUST far fallire la build.

#### Scenario: Modifica del testo di una pagina
- **WHEN** si modifica il corpo di `src/content/pages/storia.md` e si ricostruisce il sito
- **THEN** la pagina `/storia/` mostra il nuovo testo, senza modifiche al codice

#### Scenario: Frontmatter incompleto
- **WHEN** a `chi-siamo.md` manca `title`
- **THEN** `npm run build` fallisce indicando il file e il campo

### Requirement: Route delle pagine
Il sito SHALL generare queste pagine statiche:
- `/` dal file `home.md`;
- `/come-lo-abbiamo-costruito/`, `/storia/`, `/chi-siamo/` dai file omonimi.
Il `<title>` di ogni pagina SHALL essere composto dal `title` della pagina e dal nome del sito;
la meta description SHALL essere la `description` della pagina.

#### Scenario: Build delle pagine
- **WHEN** si esegue `npm run build`
- **THEN** `dist/` contiene `index.html`, `come-lo-abbiamo-costruito/index.html`,
  `storia/index.html` e `chi-siamo/index.html`

### Requirement: Riquadro informazioni evento in home
La home SHALL mostrare, prima del testo Markdown, un riquadro con titolo dell'evento, data in
italiano estesa (es. "sabato 19 dicembre 2026"), orario, luogo con indirizzo, fascia d'età,
costo e modalità di prenotazione, tutti letti dal file dati. La data MUST essere marcata con
`<time datetime="AAAA-MM-GG">` e il giorno mostrato MUST corrispondere alla data del file a
prescindere dal fuso orario della macchina di build.

#### Scenario: Data formattata
- **WHEN** `evento.data` vale `2026-12-19`
- **THEN** la home mostra "sabato 19 dicembre 2026" dentro `<time datetime="2026-12-19">`

#### Scenario: Link di prenotazione
- **WHEN** è presente `evento.prenotazione.url`
- **THEN** il testo della prenotazione è il link a quell'URL

#### Scenario: Prenotazione senza link
- **WHEN** `evento.prenotazione.url` è assente
- **THEN** il riquadro mostra il testo della prenotazione senza link

