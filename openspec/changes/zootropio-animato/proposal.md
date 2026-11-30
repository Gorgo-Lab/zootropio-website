## Why

La home deve far capire a colpo d'occhio di cosa si parla: uno zootropio che gira. Serve
un'animazione leggerissima, che non pesi sul caricamento da smartphone, non distragga chi
legge e non dia fastidio a chi è sensibile al movimento.

## What Changes

- Nuovo componente `src/components/Zootropio.astro`: illustrazione SVG inline di uno zootropio
  il cui tamburo gira (fessure che scorrono) mentre, dentro, una piccola figura si muove a
  scatti come in una striscia animata. Solo CSS, nessun JavaScript, nessuna risorsa esterna.
- La home mostra il componente tra il titolo e il riquadro dell'evento.
- Con `prefers-reduced-motion: reduce` l'illustrazione è ferma.
- Token di movimento (durate) e colori dell'illustrazione in `src/styles/tokens.css`, così la
  grafica definitiva può sostituire il componente o solo restilizzarlo.

- Controllo "Ferma l'animazione" senza JavaScript (WCAG 2.2.2: un movimento continuo deve
  potersi fermare).
- Correzione dello spazio mancante tra data e orario nel riquadro dell'evento, emersa dagli
  screenshot di verifica.

Fuori scope: grafica definitiva dell'illustrazione, animazioni in altre pagine.

## Capabilities

### New Capabilities

- `animazione-zootropio`: illustrazione animata dello zootropio in home, leggera, decorativa e
  rispettosa delle preferenze di movimento.

### Modified Capabilities

Nessuna.

## Impact

- Nuovo: `src/components/Zootropio.astro`.
- Modificati: `src/pages/index.astro`, `src/styles/tokens.css`,
  `src/components/EventInfo.astro` (spazio tra data e orario), `AGENTS.md` (struttura).
- Nessuna dipendenza nuova.
