## MODIFIED Requirements

### Requirement: Contenuto minimo del file dati
Il file dati SHALL contenere almeno:
- sito: nome, descrizione breve, lingua (codice ISO, es. `it`);
- evento: titolo, fascia d'età dei bambini, costo, posti disponibili (facoltativo), modalità di
  prenotazione (testo ed eventuale link), note facoltative e una lista `sessioni` (almeno una).
  Ogni sessione ha: data (formato `AAAA-MM-GG`); turni orari (lista di `inizio`/`fine` in
  formato `HH:MM`) oppure un orario descrittivo (es. "pomeriggio"); luogo con nome e indirizzo
  facoltativo;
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

#### Scenario: Vecchio campo partner
- **WHEN** `src/data/site.yaml` contiene ancora la chiave `partner`
- **THEN** `npm run build` fallisce indicando la chiave non riconosciuta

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
