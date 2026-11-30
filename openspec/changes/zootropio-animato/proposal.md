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

Fuori scope: grafica definitiva dell'illustrazione, controlli play/pausa, animazioni in
altre pagine.

## Capabilities

### New Capabilities

- `animazione-zootropio`: illustrazione animata dello zootropio in home, leggera, decorativa e
  rispettosa delle preferenze di movimento.

### Modified Capabilities

Nessuna.

## Impact

- Nuovo: `src/components/Zootropio.astro`.
- Modificati: `src/pages/index.astro`, `src/styles/tokens.css`, `AGENTS.md` (struttura).
- Nessuna dipendenza nuova.
