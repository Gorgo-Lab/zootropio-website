## MODIFIED Requirements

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
