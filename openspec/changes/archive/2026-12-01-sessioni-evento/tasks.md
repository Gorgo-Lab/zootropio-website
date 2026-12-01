## 1. Schema e dati

- [x] 1.1 In `src/content.config.ts` sostituire `data`/`ora_inizio`/`ora_fine`/`luogo` con `sessioni` (turni e orario mutuamente esclusivi, almeno uno; indirizzo facoltativo), aggiungere le validazioni di turni e ordine delle sessioni, rendere facoltativo `url` degli organizzatori, aggiungere `partner` e `contributo` facoltativi
- [x] 1.2 Migrare `src/data/site.yaml` con i dati della locandina (titolo, sessioni, organizzatori Martelab Gorgonzola e Visioni d'Arte, partner Ca' Busca, contributo Città di Gorgonzola); restano `# MOCK` URL di Martelab, contatti, età, costo, prenotazione

## 2. Formattazione e componenti

- [x] 2.1 In `src/lib/format.ts` aggiungere `formatTurni` e rimuovere `formatOrario`
- [x] 2.2 Aggiornare `EventInfo.astro` con l'elenco delle sessioni (`<time>`, orario, luogo)
- [x] 2.3 Aggiornare `SiteFooter.astro`: organizzatori con URL facoltativo, sezioni "In collaborazione con" e "Con il contributo di"

## 3. Contenuti e documentazione

- [x] 3.1 Aggiornare i testi: Gorgo Lab → Martelab Gorgonzola (`chi-siamo.md`, `come-lo-abbiamo-costruito.md`, frontmatter), mutoscopio e attività della locandina in `home.md`, paragrafo sul mutoscopio in `storia.md`, enti sostenitori in `chi-siamo.md`
- [x] 3.2 Aggiornare `openspec/config.yaml` (context), `AGENTS.md` e `README.md` con il nome dell'organizzatore, le due date e l'URL pubblico del sito

## 4. Correzioni da review

- [x] 4.0 "Workshop" → "laboratorio" nei testi; marcatori `DA VERIFICARE` sulle affermazioni dedotte; `aria-label` sull'elenco delle sessioni; un solo errore per turno invertito; smoke test che verifica in home ogni data di `evento.sessioni`

## 5. Verifica

- [x] 4.1 Verificare la validazione: build fallita con sessione senza orario, turno invertito, turni sovrapposti, sessioni fuori ordine, turni e orario insieme; poi ripristinare con una copia di backup (non `git checkout`)
- [x] 4.2 Verificare l'output: due sessioni in home con `<time>` corretti, "14:00–15:30 e 15:45–17:15", "pomeriggio", footer con partner e contributo, nessun "Gorgo Lab" in pagine e dati
- [x] 4.3 `npm run build` e `npm run test:dist` senza errori
- [x] 4.4 `npm run check` senza errori né warning
