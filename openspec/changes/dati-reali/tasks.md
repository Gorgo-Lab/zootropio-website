## 1. Schema e dati

- [ ] 1.1 `src/content.config.ts`: `partner` → `ospitanti`, campo facoltativo `evento.posti`, oggetto `site` con `strict()`
- [ ] 1.2 `src/data/site.yaml`: luoghi e indirizzi, posti, prenotazione, contatti senza telefono, social e siti, Martelab con URL e descrizione, Ca' Busca in `ospitanti`; `DA VERIFICARE` per la prenotazione del 9 gennaio

## 2. Componenti

- [ ] 2.1 `EventInfo.astro`: voce "Posti" se presente
- [ ] 2.2 `SiteFooter.astro`: `ospitanti` con riga "Ospitato da" e nella fascia loghi

## 3. Testi

- [ ] 3.1 `home.md`: chi conduce, materiale, niente vestiti né merenda, template da colorare, gruppi, foto, zootropio in biblioteca; marcatori chiusi rimossi
- [ ] 3.2 `chi-siamo.md`: Martelab e Gorgo Lab, ruolo di Visioni d'Arte, Ca' Busca come sede
- [ ] 3.3 `come-lo-abbiamo-costruito.md`: strisce di carta, circa 30 cm, motore, taglio laser e stampa 3D, soci Martelab nel Gorgo Lab
- [ ] 3.4 `openspec/config.yaml` (context) e `AGENTS.md` dove citano partner o il ruolo degli enti

## 4. Animazione

- [ ] 4.1 `tokens.css`: `--motion-zootropio-rotation: 0.55s`

## 5. Verifica

- [ ] 5.1 Build fallita con la vecchia chiave `partner`; poi ripristinare
- [ ] 5.2 Output: posti nel riquadro, "Ospitato da" nel footer, email e social, nessun telefono
- [ ] 5.3 `npm run build` e `npm run test:dist` senza errori
- [ ] 5.4 `npm run check` senza errori né warning
