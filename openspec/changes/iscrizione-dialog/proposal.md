## Why

Oggi la modalità di iscrizione è una riga di testo dentro il riquadro dell'evento: poco visibile
per un genitore che arriva da smartphone. Serve un invito all'azione chiaro, un pulsante
centrale, che apra un riquadro con tutto ciò che serve per iscriversi: data e turni, cosa
scrivere, a quale indirizzo, e un modo rapido per aprire l'email.

## What Changes

- Pulsante centrale **"Iscriviti, è gratis"** sotto le schede delle date, nel riquadro
  dell'evento (etichetta dal file dati).
- Al tocco si apre un **dialog** nello stile del sito (scheda di carta, titolo a etichetta),
  realizzato con la Popover API di HTML, senza JavaScript. Contiene:
  - le date con iscrizioni aperte, con turni e luogo;
  - una frase con cosa indicare (nome ed età del bambino, telefono, turno) e l'indirizzo
    email scritto in chiaro;
  - un pulsante **"Scrivi l'email"** (`mailto:` con oggetto e traccia del messaggio già
    compilati);
  - per le date con iscrizioni non ancora aperte, una frase che lo dice;
  - un pulsante **"Chiudi"**; il dialog si chiude anche con Esc o toccando fuori.
- Dati: flag `iscrizioni_aperte` per sessione, testi del pulsante e dell'oggetto email in
  `evento.prenotazione`. Il testo di prenotazione nel riquadro non contiene più la frase scritta
  a mano sul 9 gennaio: la frase sulle date non ancora aperte è generata dai dati.
- Smoke test: pulsante, dialog e link email presenti in home.

Fuori scope: modulo di iscrizione online, invio automatico delle email.

## Capabilities

### New Capabilities

- `iscrizione`: pulsante e dialog di iscrizione.

### Modified Capabilities

- `dati-sito`: campi `iscrizioni_aperte`, `prenotazione.pulsante`, `prenotazione.oggetto`.
- `pagine-contenuto`: nel riquadro, frase generata per le date con iscrizioni non ancora aperte.
- `deploy-sito`: lo smoke test verifica pulsante, dialog e link email.

## Impact

- Nuovo: `src/components/Iscrizione.astro`.
- Modificati: `src/components/EventInfo.astro`, `src/content.config.ts`, `src/data/site.yaml`,
  `src/lib/format.ts`, `scripts/smoke-test.mjs`, `AGENTS.md`.
- Nessuna dipendenza nuova, nessun JavaScript.
