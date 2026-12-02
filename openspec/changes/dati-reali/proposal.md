## Why

Gli organizzatori hanno fornito gran parte dei dati reali: luoghi, posti, prenotazione,
contatti, ruoli degli enti e dettagli del laboratorio e dello zootropio. Il sito mostra ancora
valori inventati (email, telefono, descrizioni) e diverse frasi marcate `DA VERIFICARE`. Inoltre
Ca' Busca non è un partner ma il centro culturale che ospita l'evento, e Martelab è
l'associazione che co-gestisce il Gorgo Lab, il makerspace di Gorgonzola.

## What Changes

- **BREAKING** (schema dati): la lista `partner` diventa `ospitanti` (enti che ospitano
  l'evento); nel footer la riga è "Ospitato da".
- Nuovo campo facoltativo `evento.posti`, mostrato nel riquadro dell'evento ("Posti").
- Dati reali in `src/data/site.yaml`:
  - luoghi: Lab 4 e Sala conferenze nuova, entrambi a Ca' Busca, Vicolo Ca' Busca 5;
  - prenotazione per email a info@martelab.it;
  - 20 posti per turno;
  - email di contatto; niente telefono;
  - social e siti (Instagram e sito di Visioni d'Arte, Gorgo Lab);
  - Martelab con sito e descrizione.
- Testi aggiornati:
  - home: chi conduce il laboratorio, materiale fornito, template da colorare, gruppi, foto,
    lo zootropio che resta in biblioteca;
  - "Chi siamo": Martelab e Gorgo Lab, ruolo di Visioni d'Arte, Ca' Busca come sede;
  - "Come l'abbiamo costruito": solo i fatti noti (strisce di carta, circa 30 cm, motore, taglio
    laser e stampa 3D, costruito dai soci Martelab nel Gorgo Lab).
- Rimossi i marcatori `DA VERIFICARE` chiusi dalle risposte. Restano quelli ancora aperti
  (scaletta, liberatoria foto, prenotazione per il 9 gennaio, testo completo della costruzione).
- Velocità di rotazione dello zootropio portata a 2× rispetto all'originale (fessure 0,55 s per
  passo); la renna resta a 0,4 s.

Fuori scope: testi lunghi della storia e della costruzione, rimozione della bozza.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `dati-sito`: `ospitanti` al posto di `partner` (anche nel requisito sul campo `logo`), campo
  `evento.posti`.
- `identita-visiva`: fascia loghi con organizzatori, ospitanti e contributo.
- `deploy-sito`: lo smoke test verifica "Posti", "Ospitato da" e il segnaposto `{email}`.
- `layout-sito`: footer con "Ospitato da" al posto di "In collaborazione con".
- `pagine-contenuto`: riquadro dell'evento con i posti.
- `contenuti-pagine`: "Chi siamo" presenta Martelab come associazione che co-gestisce il Gorgo
  Lab; la regola "nessun Gorgo Lab" viene rimossa.

## Impact

- Modificati: `src/data/site.yaml`, `src/content.config.ts`, `src/components/EventInfo.astro`,
  `src/components/SiteFooter.astro`, `src/content/pages/home.md`, `chi-siamo.md`,
  `come-lo-abbiamo-costruito.md`, `src/styles/tokens.css`, `scripts/smoke-test.mjs`,
  `openspec/config.yaml`. `AGENTS.md` non cita `partner`: nessuna modifica necessaria.
