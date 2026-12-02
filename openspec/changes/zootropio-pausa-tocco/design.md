## Context

`Zootropio.astro` ha sotto l'SVG una `<label class="zootropio-pausa">` con checkbox visibile;
la regola `.zootropio-box:has(input:checked) .zootropio *` mette in pausa le animazioni. Le
durate stanno in `tokens.css` (`--motion-zootropio-rotation`, `--motion-zootropio-frame`).

## Goals / Non-Goals

**Goals:** nessun controllo visibile, pausa ancora conforme a WCAG 2.2.2, nessun JavaScript;
animazione più vivace.

**Non-Goals:** pausa automatica dopo un tempo, controlli aggiuntivi.

## Decisions

### 1. L'illustrazione è la `<label>` della checkbox
Il contenitore diventa `<label class="zootropio-box">` con dentro, nell'ordine:
`<input type="checkbox" class="visually-hidden">`, un `<span class="visually-hidden">` con il
nome accessibile ("Ferma l'animazione dello zootropio"), l'SVG (`aria-hidden`) e un
suggerimento `<span class="zootropio-suggerimento">` visibile solo con
`.zootropio-box:has(input:focus-visible)`. Un clic in qualsiasi punto della label commuta la
checkbox (comportamento nativo). La pausa resta la regola `:has(input:checked)`.
Focus visibile: `outline` sul contenitore con `:has(input:focus-visible)`, perché la checkbox
nascosta non ha un'area visibile. `cursor: pointer` sul contenitore.
Alternativa scartata: `:hover` che mette in pausa. Su touch non esiste e su desktop fermerebbe
l'animazione ogni volta che il mouse passa sopra.

### 2. Movimento ridotto
Con `prefers-reduced-motion: reduce` la checkbox riceve `display: none` (non raggiungibile con
Tab) e il cursore torna normale. L'illustrazione resta statica come oggi.

### 3. Velocità 1,5×
`--motion-zootropio-rotation: 0.75s` (da 1.1s) e `--motion-zootropio-frame: 0.4s` (da 0.6s).
La striscia interna deriva dalla rotazione (`× 9`), quindi accelera nella stessa proporzione e
il loop resta continuo.

## Risks / Trade-offs

- [Chi non sa del tocco non scopre la pausa] → è la stessa interazione di molti video e
  GIF; il suggerimento compare al focus da tastiera; chi è sensibile al movimento ha
  comunque `prefers-reduced-motion`.
- [Movimento più veloce] → resta sotto i 3 lampeggi al secondo (nessun lampeggiamento: solo
  traslazioni e un cambio di posa ogni 0,1 s di una piccola figura).
