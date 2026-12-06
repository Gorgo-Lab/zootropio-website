## 1. Dati

- [ ] 1.1 `src/content.config.ts`: `iscrizioni_aperte` (boolean, default false) nelle sessioni; `prenotazione.pulsante` e `prenotazione.oggetto`
- [ ] 1.2 `src/data/site.yaml`: `iscrizioni_aperte: true` sul 19 dicembre, pulsante "Iscriviti, è gratis", oggetto dell'email, testo di prenotazione senza la frase scritta a mano sul 9 gennaio

## 2. Componenti

- [ ] 2.1 `src/lib/format.ts`: `mailtoIscrizione()` (destinatario, oggetto, traccia con eventuale turno)
- [ ] 2.2 `src/components/Iscrizione.astro`: pulsante centrale e dialog popover (ruolo, titolo, sessioni aperte, testo con email, "Scrivi l'email", frase per le sessioni non aperte, "Chiudi"), stili con fallback `@supports` e movimento ridotto
- [ ] 2.3 `EventInfo.astro`: usare `Iscrizione` sotto le schede; frase generata per le sessioni non aperte nella voce Prenotazione

## 3. Smoke test e documentazione

- [ ] 3.1 `scripts/smoke-test.mjs`: pulsante con `popovertarget`, dialog `popover` con `role="dialog"`, link `mailto:` all'email dei contatti nel dialog
- [ ] 3.2 `AGENTS.md`: come aprire o chiudere le iscrizioni di una data e cambiare i testi

## 4. Verifica

- [ ] 4.1 Playwright in Docker (375 e 1280 px): apertura al tocco, contenuto, `mailto` corretto, chiusura con "Chiudi", Esc e tocco fuori, focus di ritorno al pulsante; screenshot del dialog
- [ ] 4.2 `npm run build` e `npm run test:dist` senza errori
- [ ] 4.3 `npm run check` senza errori né warning
