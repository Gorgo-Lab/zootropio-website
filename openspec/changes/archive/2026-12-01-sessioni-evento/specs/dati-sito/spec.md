## MODIFIED Requirements

### Requirement: Contenuto minimo del file dati
Il file dati SHALL contenere almeno:
- sito: nome, descrizione breve, lingua (codice ISO, es. `it`);
- evento: titolo, fascia d'età dei bambini, costo, modalità di prenotazione (testo ed
  eventuale link), note facoltative e una lista `sessioni` (almeno una). Ogni sessione ha:
  data (formato `AAAA-MM-GG`); turni orari (lista di `inizio`/`fine` in formato `HH:MM`)
  oppure un orario descrittivo (es. "pomeriggio"); luogo con nome e indirizzo facoltativo;
- organizzatori: uno o più, ciascuno con nome, descrizione breve e URL facoltativo;
- partner e contributo: liste facoltative di enti (nome e URL facoltativo);
- contatti: email, telefono facoltativo, profili social facoltativi (etichetta + URL);
- SEO: immagine Open Graph facoltativa (titolo e descrizione delle pagine stanno nel
  frontmatter Markdown, il nome del sito in `sito.nome`);
- navigazione: elenco ordinato di voci (etichetta + percorso).

#### Scenario: Dati letti dalle pagine
- **WHEN** viene eseguita la build
- **THEN** ogni dato elencato è disponibile alle pagine tramite un'unica funzione tipizzata

## ADDED Requirements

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
