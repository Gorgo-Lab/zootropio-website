## Why

La locandina ufficiale dell'evento contraddice i dati del sito. L'organizzatore è **Martelab
Gorgonzola** (non Gorgo Lab), con Visioni d'Arte ETS e il contributo della Città di
Gorgonzola. Il laboratorio ha **due turni** il 19 dicembre 2026 (14:00–15:30 e 15:45–17:15, Lab
4) e una **seconda data** il 9 gennaio 2027 (pomeriggio, Sala conferenze nuova, Ca' Busca).
Riguarda zootropio **e mutoscopio**. Lo schema attuale ammette una sola data con un solo orario:
così il sito non può dire ai genitori quando e dove andare.

## What Changes

- **BREAKING** (schema dati): in `src/data/site.yaml`, `evento.data`, `ora_inizio`, `ora_fine` e
  `luogo` sono sostituiti da `evento.sessioni`: una lista ordinata di sessioni, ciascuna con
  data, turni orari (`inizio`/`fine`) oppure un orario descrittivo ("pomeriggio") e luogo
  (indirizzo facoltativo).
- URL degli organizzatori facoltativo. Nuove liste facoltative `partner` e `contributo` (enti
  che collaborano o sostengono), mostrate nel footer.
- Riquadro dell'evento in home: una voce per ogni sessione, con data estesa, turni e luogo.
- Dati reali dalla locandina: titolo "Laboratorio creativo di animazione", organizzatori,
  sessioni. Restano mock contatti, età, costo, prenotazione e l'URL di Martelab.
- Testi: Gorgo Lab → Martelab Gorgonzola; nella home e nella storia compaiono mutoscopio,
  collage e coloritura, come nella locandina; "workshop" diventa "laboratorio". Aggiornati contesto OpenSpec, `AGENTS.md`,
  `README.md`.

Fuori scope: grafica, loghi (change `grafica-definitiva`), contatti reali.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `dati-sito`: contenuto minimo del file dati (sessioni al posto di data/orari/luogo singoli,
  URL organizzatori facoltativo, partner e contributo) e nuove regole di validazione delle
  sessioni.
- `pagine-contenuto`: riquadro dell'evento con più sessioni e turni.
- `layout-sito`: footer con partner e contributo; enti senza URL come testo semplice.
- `deploy-sito`: lo smoke test verifica che ogni sessione del file dati compaia in home.
- `contenuti-pagine`: "Chi siamo" presenta Martelab Gorgonzola, Visioni d'Arte ETS e gli enti
  che sostengono il progetto.

## Impact

- Modificati: `src/data/site.yaml`, `src/content.config.ts`, `src/lib/format.ts`,
  `src/components/EventInfo.astro`, `src/components/SiteFooter.astro`, `src/content/pages/*.md`,
  `openspec/config.yaml`, `AGENTS.md`, `README.md`.
- Modificato anche `scripts/smoke-test.mjs` (controllo delle sessioni in home).
- Nessuna dipendenza nuova.
