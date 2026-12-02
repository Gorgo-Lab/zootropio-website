## 1. Schema e dati

- [x] 1.1 `src/content.config.ts`: `partner` → `ospitanti`, campo facoltativo `evento.posti`, oggetto `site` con `strict()`
- [x] 1.2 `src/data/site.yaml`: luoghi e indirizzi, posti, prenotazione, contatti senza telefono, social e siti, Martelab con URL e descrizione, Ca' Busca in `ospitanti`; `DA VERIFICARE` per la prenotazione del 9 gennaio

## 2. Componenti

- [x] 2.1 `EventInfo.astro`: voce "Posti" se presente
- [x] 2.2 `SiteFooter.astro`: `ospitanti` con riga "Ospitato da" e nella fascia loghi

## 3. Testi

- [x] 3.1 `home.md`: chi conduce, materiale, niente vestiti né merenda, template da colorare, gruppi, foto, zootropio in biblioteca; marcatori chiusi rimossi
- [x] 3.2 `chi-siamo.md`: Martelab e Gorgo Lab, ruolo di Visioni d'Arte, Ca' Busca come sede
- [x] 3.3 `come-lo-abbiamo-costruito.md`: strisce di carta, circa 30 cm, motore, taglio laser e stampa 3D, soci Martelab nel Gorgo Lab
- [x] 3.4 `openspec/config.yaml` (context) con il ruolo degli enti; `AGENTS.md` verificato, non cita partner

## 4. Animazione

- [x] 4.1 `tokens.css`: `--motion-zootropio-rotation: 0.55s`

## 4b. Correzioni da review

- [x] 4.2 Prenotazione: segnaposto `{email}` sostituito da `EventInfo` con link `mailto:`; frase sulle modalità del 9 gennaio
- [x] 4.3 Smoke test: "Posti", "Ospitato da" e `{email}` non sostituito; verificato su una copia alterata di `dist/`
- [x] 4.4 `chi-siamo.md`: tolta l'affermazione non fornita ("lavoro manuale")

## 5. Verifica

- [x] 5.1 Build fallita con la vecchia chiave `partner`; poi ripristinare
- [x] 5.2 Output: posti nel riquadro, "Ospitato da" nel footer, email e social, nessun telefono
- [x] 5.3 `npm run build` e `npm run test:dist` senza errori
- [x] 5.4 `npm run check` senza errori né warning
