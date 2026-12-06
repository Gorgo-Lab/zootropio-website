## 1. Dati

- [x] 1.1 `src/content.config.ts`: `iscrizioni_aperte` (boolean, default false) nelle sessioni; `prenotazione.pulsante` e `prenotazione.oggetto`
- [x] 1.2 `src/data/site.yaml`: `iscrizioni_aperte: true` sul 19 dicembre, pulsante "Iscriviti, è gratis", oggetto dell'email, testo di prenotazione senza la frase scritta a mano sul 9 gennaio

## 2. Componenti

- [x] 2.1 `src/lib/format.ts`: `mailtoIscrizione()` (destinatario, oggetto, traccia con eventuale turno)
- [x] 2.2 `src/components/Iscrizione.astro`: pulsante centrale e dialog popover (ruolo, titolo, sessioni aperte, testo con email, "Scrivi l'email", frase per le sessioni non aperte, "Chiudi"), stili con fallback `@supports` e movimento ridotto
- [x] 2.3 `EventInfo.astro`: usare `Iscrizione` sotto le schede; frase generata per le sessioni non aperte nella voce Prenotazione

- [x] 2.4 `EventInfo.astro`: inclinazione alternata limitata alle schede delle date (il pulsante inserito spostava `nth-child` e inclinava la scheda dei dettagli)

## 2b. Correzioni da review

- [x] 2.5 Smoke test: link `iscrizione__email` cercato direttamente ed email letta dalla sezione `contatti`; controlli solo se c'è una data con iscrizioni aperte
- [x] 2.6 Nessun pulsante né dialog senza date aperte; schema: `{email}` obbligatorio nel testo se manca `url`

## 3. Smoke test e documentazione

- [x] 3.1 `scripts/smoke-test.mjs`: pulsante con `popovertarget`, dialog `popover` con `role="dialog"`, link `mailto:` all'email dei contatti nel dialog
- [x] 3.2 `AGENTS.md`: come aprire o chiudere le iscrizioni di una data e cambiare i testi

## 4. Verifica

- [x] 4.1 Verifica manuale (script temporaneo, non versionato) con Playwright in Docker (375 e 1280 px): apertura al tocco, contenuto, `mailto` corretto, chiusura con "Chiudi", Esc e tocco fuori, focus di ritorno al pulsante; screenshot del dialog
- [x] 4.2 `npm run build` e `npm run test:dist` senza errori
- [x] 4.3 `npm run check` senza errori né warning
