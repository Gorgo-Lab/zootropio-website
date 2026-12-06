# dati-sito Specification

## Purpose
File unico `src/data/site.yaml` con tutte le informazioni e i metadati del sito, validato a build time, con flag `bozza` per i dati provvisori.
## Requirements
### Requirement: File dati unico del sito
Il sito SHALL leggere tutte le informazioni e i metadati che mostra (identità del sito, evento,
organizzatori, contatti, SEO, navigazione) da un unico file `src/data/site.yaml`. Nessun
componente, layout o route MUST contenere dati dell'evento o di contatto scritti a mano.

#### Scenario: Modifica di un dato
- **WHEN** chi gestisce i contenuti cambia l'orario dell'evento in `src/data/site.yaml` e
  ricostruisce il sito
- **THEN** il nuovo orario compare in ogni punto del sito in cui è mostrato, senza modifiche
  ad altri file

### Requirement: Contenuto minimo del file dati
Il file dati SHALL contenere almeno:
- sito: nome, descrizione breve, lingua (codice ISO, es. `it`);
- evento: titolo, fascia d'età dei bambini, costo, posti disponibili (facoltativo), modalità di
  prenotazione (testo, con il segnaposto facoltativo `{email}`, eventuale link, etichetta del
  pulsante di iscrizione e oggetto dell'email di iscrizione), note facoltative e una lista
  `sessioni` (almeno una). Ogni sessione ha: data (formato `AAAA-MM-GG`); turni orari (lista di
  `inizio`/`fine` in formato `HH:MM`) oppure un orario descrittivo (es. "pomeriggio"); luogo con
  nome e indirizzo facoltativo; flag `iscrizioni_aperte` (facoltativo, `false` se assente);
- organizzatori: uno o più, ciascuno con nome, descrizione breve e URL facoltativo;
- ospitanti e contributo: liste facoltative di enti (nome e URL facoltativo): chi ospita
  l'evento e chi lo sostiene;
- contatti: email, telefono facoltativo, profili social facoltativi (etichetta + URL);
- SEO: immagine Open Graph facoltativa (titolo e descrizione delle pagine stanno nel
  frontmatter Markdown, il nome del sito in `sito.nome`);
- navigazione: elenco ordinato di voci (etichetta + percorso).

#### Scenario: Dati letti dalle pagine
- **WHEN** viene eseguita la build
- **THEN** ogni dato elencato è disponibile alle pagine tramite un'unica funzione tipizzata

#### Scenario: Email mancante nel testo di prenotazione
- **WHEN** `evento.prenotazione.testo` non contiene `{email}` e `evento.prenotazione.url` è
  assente
- **THEN** `npm run build` fallisce indicando `evento.prenotazione.testo`

#### Scenario: Vecchio campo partner
- **WHEN** `src/data/site.yaml` contiene ancora la chiave `partner`
- **THEN** `npm run build` fallisce indicando la chiave non riconosciuta

### Requirement: Validazione a build time
Il file dati SHALL essere validato da uno schema durante la build. Un campo obbligatorio
mancante, una data o un orario malformati, un'email non valida o un URL non `http(s)` MUST far fallire la
build con un messaggio che indica il campo.

#### Scenario: Campo obbligatorio mancante
- **WHEN** si rimuove `evento.titolo` da `src/data/site.yaml` e si esegue `npm run build`
- **THEN** la build fallisce indicando il campo mancante

#### Scenario: Email non valida
- **WHEN** `contatti.email` vale `non-una-email`
- **THEN** la build fallisce indicando `contatti.email`

### Requirement: Valori mock riconoscibili
Finché i dati non sono definitivi, il file dati SHALL avere il flag `bozza: true` e i valori
inventati SHALL essere marcati con un commento `# MOCK`. Con `bozza: true` ogni pagina MUST
mostrare un avviso visibile "Informazioni provvisorie" e includere
`<meta name="robots" content="noindex">`.

#### Scenario: Sito in bozza
- **WHEN** `bozza` vale `true`
- **THEN** ogni pagina generata mostra l'avviso di dati provvisori e contiene il meta `noindex`

#### Scenario: Sito definitivo
- **WHEN** `bozza` vale `false`
- **THEN** nessuna pagina mostra l'avviso né contiene il meta `noindex`

### Requirement: Validazione delle sessioni
Lo schema SHALL far fallire la build, indicando il campo, se:
- una sessione non ha né turni né orario descrittivo;
- in un turno `fine` non è successiva a `inizio`, o due turni della stessa sessione si
  sovrappongono o non sono in ordine;
- le sessioni non sono in ordine di data crescente o due sessioni hanno la stessa data.

#### Scenario: Sessione senza orario
- **WHEN** una sessione non ha `turni` né `orario`
- **THEN** `npm run build` fallisce indicando la sessione

#### Scenario: Turno invertito
- **WHEN** un turno ha `inizio: "15:30"` e `fine: "14:00"`
- **THEN** `npm run build` fallisce indicando il turno

#### Scenario: Sessioni fuori ordine
- **WHEN** la sessione del 2027-01-09 precede quella del 2026-12-19
- **THEN** `npm run build` fallisce indicando l'ordine delle sessioni

### Requirement: Logo degli enti
Organizzatori, ospitanti ed enti di contributo SHALL poter avere un campo facoltativo `logo`: il
percorso di un file in `public/loghi/` (formati `svg`, `webp`, `png`). La build MUST fallire,
indicando il campo, se il percorso non inizia con `/loghi/`, ha un'estensione diversa o il file
non esiste.

#### Scenario: File mancante
- **WHEN** un ente ha `logo: /loghi/inesistente.webp`
- **THEN** `npm run build` fallisce indicando il campo `logo` dell'ente

#### Scenario: Percorso non valido
- **WHEN** un ente ha `logo: https://esempio.org/logo.png`
- **THEN** `npm run build` fallisce indicando il campo `logo` dell'ente

