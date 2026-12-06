## 1. Contenuti

- [ ] 1.1 `home.md`: Biblioteca civica "Franco Galato" (via Montenero 30, Gorgonzola) in "E dopo il laboratorio?"; rimuovere i marcatori su scaletta, biblioteca e foto
- [ ] 1.2 `chi-siamo.md`: rimando a www.gorgolab.it al posto del marcatore su Martelab

## 2. Pubblicazione

- [ ] 2.1 `src/data/site.yaml`: `bozza: false` (commit separato)

## 3. Verifica

- [ ] 3.1 Nessun avviso "Informazioni provvisorie" né `noindex` nelle pagine (la 404 resta `noindex`); marcatori residui solo in "Come l'abbiamo costruito"
- [ ] 3.2 `npm run build` e `npm run test:dist` (anche con `SITE_URL`) senza errori
- [ ] 3.3 `npm run check` senza errori né warning
