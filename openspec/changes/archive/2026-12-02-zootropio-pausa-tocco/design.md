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

- [Chi usa mouse o touch non ha indizi visivi che lo zootropio si fermi al tocco] → **rischio
  accettato** dall'utente scegliendo di non avere controlli visibili: è l'interazione comune di
  video e GIF, il suggerimento compare al focus da tastiera, gli screen reader leggono il nome
  del controllo e chi è sensibile al movimento ha `prefers-reduced-motion`. Un suggerimento
  all'`:hover` è stato scartato per non aggiungere testo sopra l'illustrazione.
- [Movimento più veloce] → la renna cambia posa 10 volte al secondo (ogni 0,1 s), ma non è un
  lampeggio: è il cambio di forma di una figura piccola, senza variazioni di luminosità a pieno
  campo, quindi fuori dall'ambito di WCAG 2.3.1 (tre lampeggi).
- [Doppio tocco] → `touch-action: manipulation` evita lo zoom del browser e `user-select: none`
  la selezione del testo nascosto; due tocchi rapidi fermano e riavviano, come atteso.
- [Una regressione può togliere la pausa senza errori] → lo smoke test verifica in
  `index.html` la checkbox `.zootropio-pausa` nella label dell'illustrazione e il suo nome
  accessibile.
