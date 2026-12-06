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
La home SHALL mostrare, prima del testo Markdown, un riquadro con titolo dell'evento e, per
ogni sessione nell'ordine del file dati, data in italiano estesa (es. "sabato 19 dicembre
2026"), turni orari (es. "14:00–15:30 e 15:45–17:15") oppure l'orario descrittivo, e luogo con
indirizzo se presente; poi fascia d'età, costo, posti (se indicati) e modalità di
prenotazione, seguita, per ogni sessione senza iscrizioni aperte, dalla frase "Per <data
estesa> le iscrizioni apriranno più avanti.". Tutto è letto dal file dati. Ogni data MUST essere
marcata con `<time datetime="AAAA-MM-GG">` e il giorno mostrato MUST corrispondere alla data
del file a prescindere dal fuso orario della macchina di build.

#### Scenario: Data formattata
- **WHEN** una sessione ha `data: "2026-12-19"`
- **THEN** la home mostra "sabato 19 dicembre 2026" dentro `<time datetime="2026-12-19">`

#### Scenario: Più turni
- **WHEN** una sessione ha i turni 14:00–15:30 e 15:45–17:15
- **THEN** la home mostra "14:00–15:30 e 15:45–17:15" per quella sessione

#### Scenario: Orario descrittivo
- **WHEN** una sessione ha `orario: pomeriggio` e nessun turno
- **THEN** la home mostra "pomeriggio" per quella sessione

#### Scenario: Più sessioni
- **WHEN** il file dati ha due sessioni
- **THEN** la home mostra due voci, nell'ordine del file, ciascuna con data, orario e luogo

#### Scenario: Posti
- **WHEN** è presente `evento.posti`
- **THEN** il riquadro mostra la voce "Posti" con quel testo; se assente, la voce non compare

#### Scenario: Link di prenotazione
- **WHEN** è presente `evento.prenotazione.url`
- **THEN** il testo della prenotazione è il link a quell'URL

#### Scenario: Prenotazione senza link
- **WHEN** `evento.prenotazione.url` è assente
- **THEN** il riquadro mostra il testo della prenotazione senza link

#### Scenario: Email nel testo di prenotazione
- **WHEN** `evento.prenotazione.testo` contiene `{email}`
- **THEN** il riquadro mostra al suo posto `contatti.email` come link `mailto:`

#### Scenario: Iscrizioni non ancora aperte
- **WHEN** la sessione del 2027-01-09 non ha `iscrizioni_aperte: true`
- **THEN** la voce Prenotazione aggiunge "Per sabato 9 gennaio 2027 le iscrizioni apriranno più
  avanti."

