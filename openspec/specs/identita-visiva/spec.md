# identita-visiva Specification

## Purpose
Identità visiva ispirata alla locandina dell'evento: palette, tipografia, etichette di carta strappata, schede dell'evento, loghi segnaposto e pagina 404.
## Requirements
### Requirement: Palette dalla locandina
I token di colore SHALL riprendere la locandina: sfondo carta crema, superfici più chiare,
rosso feltro, verde abete, inchiostro quasi nero, oro per le decorazioni. Ogni combinazione
testo/sfondo usata dal sito MUST avere contrasto almeno AA (4.5:1 per il testo normale); l'oro
MUST NOT essere usato per il testo.

#### Scenario: Contrasto
- **WHEN** si calcola il contrasto delle coppie testo/sfondo definite nei token
- **THEN** ogni coppia è almeno 4.5:1

### Requirement: Tipografia
I titoli SHALL usare il font Fredoka servito dal sito (`public/fonts/`, formato `woff2`, con la
licenza OFL accanto), con `font-display: swap` e fallback ai font di sistema; il testo SHALL
usare i font di sistema. Il font dei titoli MUST essere precaricato dal layout.

#### Scenario: Font locale
- **WHEN** si apre una pagina
- **THEN** il font dei titoli è caricato da `/fonts/` e nessuna richiesta va a domini esterni

### Requirement: Etichette di carta strappata
Il titolo principale di ogni pagina SHALL apparire come un'etichetta di carta dal bordo
irregolare (testo chiaro su rosso) e i titoli di sezione `h2` come etichette su verde,
ottenute con CSS (`clip-path`) senza immagini. Il testo MUST restare testo selezionabile e
leggibile dagli screen reader.

#### Scenario: Titolo di pagina
- **WHEN** si apre `/storia/`
- **THEN** il titolo "Un po' di storia" è un `<h1>` di testo con lo stile a etichetta rossa

### Requirement: Riquadro evento a schede
Il riquadro dell'evento SHALL mostrare ogni sessione come una scheda di carta con icone SVG
inline per data, orario e luogo; le icone MUST essere decorative (`aria-hidden="true"`). Su
schermi larghi le schede SHALL stare affiancate.

#### Scenario: Due sessioni
- **WHEN** il file dati ha due sessioni
- **THEN** la home mostra due schede, ciascuna con data, orario e luogo

### Requirement: Loghi segnaposto
Il footer SHALL mostrare una fascia di loghi per organizzatori, ospitanti e contributo, letti
dal file dati. Un ente con il campo `logo` SHALL essere mostrato con il suo logo ufficiale
(immagine con `alt` uguale al nome dell'ente), nello spazio occupato dal segnaposto (forma e
nome) e senza deformazioni.
Un ente senza `logo` SHALL essere mostrato con un segnaposto neutro (forma geometrica e nome
dell'ente) che MUST NOT imitare il marchio reale.

#### Scenario: Fascia loghi
- **WHEN** si apre una qualsiasi pagina
- **THEN** il footer mostra un logo o un segnaposto per ciascun ente di organizzatori,
  ospitanti e contributo

#### Scenario: Logo ufficiale
- **WHEN** l'ente "Martelab Gorgonzola" ha `logo: /loghi/martelab.webp`
- **THEN** il footer mostra `<img src="/loghi/martelab.webp" alt="Martelab Gorgonzola">` al posto
  del segnaposto

#### Scenario: Ente senza logo
- **WHEN** un ente non ha `logo`
- **THEN** il footer mostra il segnaposto con le iniziali e il nome

### Requirement: Pagina 404
Il sito SHALL avere una pagina `404.html` nello stesso stile, con un messaggio per i genitori
e un link alla home. GitHub Pages la usa per gli indirizzi inesistenti.

#### Scenario: Indirizzo inesistente
- **WHEN** si esegue `npm run build`
- **THEN** `dist/404.html` esiste e contiene un link a `/`

