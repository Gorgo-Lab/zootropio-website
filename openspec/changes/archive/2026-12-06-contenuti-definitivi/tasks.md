## 1. Contenuti

- [x] 1.1 `home.md`: Biblioteca civica "Franco Galato" (via Montenero 30, Gorgonzola) in "E dopo il laboratorio?"; rimuovere i marcatori su scaletta, biblioteca e foto
- [x] 1.2 `chi-siamo.md`: rimando a www.gorgolab.it al posto del marcatore su Martelab

## 2. Pubblicazione

- [x] 2.1 `src/data/site.yaml`: `bozza: false` (commit separato)

## 3. Verifica

- [x] 3.1 Nessun avviso "Informazioni provvisorie" né `noindex` nelle pagine (la 404 resta `noindex`); marcatori residui: "Come l'abbiamo costruito" e, in `site.yaml`, la prenotazione del 9 gennaio
- [x] 3.4 Smoke test: avviso "Informazioni provvisorie" coerente con `bozza` (correzione da review); verificato su una copia alterata di `dist/`
- [x] 3.2 `npm run build` e `npm run test:dist` (anche con `SITE_URL`) senza errori
- [x] 3.3 `npm run check` senza errori né warning
