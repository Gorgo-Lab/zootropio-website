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
- evento: titolo, data (formato `AAAA-MM-GG`), ora di inizio e di fine (`HH:MM`), luogo (nome
  e indirizzo), fascia d'età dei bambini, costo, modalità di prenotazione (testo ed
  eventuale link), note facoltative;
- organizzatori: uno o più, ciascuno con nome, descrizione breve e URL del sito;
- contatti: email, telefono facoltativo, profili social facoltativi (etichetta + URL);
- SEO: immagine Open Graph facoltativa (titolo e descrizione delle pagine stanno nel
  frontmatter Markdown, il nome del sito in `sito.nome`);
- navigazione: elenco ordinato di voci (etichetta + percorso).

#### Scenario: Dati letti dalle pagine
- **WHEN** viene eseguita la build
- **THEN** ogni dato elencato è disponibile alle pagine tramite un'unica funzione tipizzata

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

