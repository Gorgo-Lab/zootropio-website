## Why

La casella "Ferma l'animazione" sotto lo zootropio appesantisce l'hero. La pausa però va
mantenuta: un movimento continuo di oltre 5 secondi deve poter essere fermato (WCAG 2.2.2,
livello A). Inoltre lo zootropio deve risultare più vivace.

## What Changes

- La casella visibile sparisce: **toccando o cliccando lo zootropio** l'animazione si ferma e
  riparte. Da tastiera lo zootropio è raggiungibile con Tab (focus visibile, suggerimento
  "Premi Spazio per fermare o avviare" mostrato solo al focus) e si attiva con la barra
  spaziatrice. Resta senza JavaScript (checkbox nativa nascosta alla vista dentro una
  `<label>` che avvolge l'illustrazione).
- Animazione 1,5× più veloce: fessure 0,75 s per passo (da 1,1 s), renna 0,4 s per ciclo di 4
  pose (da 0,6 s). Lo scintillio della stella resta invariato.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `animazione-zootropio`: controllo di pausa sull'illustrazione stessa invece che con una
  casella visibile.
- `deploy-sito`: lo smoke test verifica che il controllo di pausa sia presente in home.

## Impact

- Modificati: `src/components/Zootropio.astro`, `src/styles/tokens.css`,
  `scripts/smoke-test.mjs`.
- Nessuna dipendenza nuova.
