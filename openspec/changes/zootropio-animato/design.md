## Context

La home (`src/pages/index.astro`) mostra titolo, `EventInfo` e il testo Markdown. Gli stili
usano token in `src/styles/tokens.css`. Vincoli: niente JavaScript se evitabile, nessuna
risorsa esterna, mobile first, `prefers-reduced-motion`, grafica sostituibile.

## Goals / Non-Goals

**Goals:** suggerire uno zootropio che gira con pochissimi byte e zero JavaScript; costo di
rendering minimo (solo `transform`, senza layout).

**Non-Goals:** un modello 3D realistico, controlli oltre alla pausa, l'illustrazione
definitiva.

## Decisions

### 1. SVG inline + CSS, vista frontale
Lo zootropio è disegnato di fronte, leggermente dall'alto: base, tamburo (rettangolo con
ellissi sopra e sotto) e fessure verticali. La rotazione si simula **facendo scorrere
orizzontalmente un gruppo di fessure** dentro una `clipPath` della forma del tamburo, con una
traslazione pari esattamente a un passo (distanza tra due fessure) in loop lineare: il loop è
perfetto e non serve calcolare una vera proiezione cilindrica. Una sfumatura scura verso i
bordi del tamburo, ferma, dà profondità.

Dietro le fessure, una piccola stella "salta" con `steps(3, jump-none)` sui keyframe
0%/50%/100%: tre pose (basso, medio, alto) in andata e ritorno, a scatti come i fotogrammi di
una striscia. È il dettaglio che racconta "animazione".

Il passo tra le fessure è definito una sola volta (costante `PASSO` nel componente) e passato
al CSS come custom property `--zootropio-passo`, usata dal keyframe: cambiando il passo il
loop resta senza scatti.

Alternative scartate:
- GIF o video: pesanti, non tematizzabili, senza controllo su `prefers-reduced-motion`.
- Canvas o JavaScript: contro i vincoli e inutile per un loop così.
- Rotazione 3D con `transform-style: preserve-3d` su elementi HTML: più complessa, rendering
  meno prevedibile sui telefoni.

### 2. Solo `transform`/`opacity`
Il gruppo delle fessure e la stella si animano con `transform: translate…`, senza layout. Su
elementi interni a un SVG i browser in genere ridisegnano l'SVG a ogni frame invece di usare
il compositor. Con un SVG di pochi elementi il costo è trascurabile, e il resto della pagina
non viene toccato.

### 3b. Pausa senza JavaScript (WCAG 2.2.2)
Il movimento è continuo, quindi serve un modo per fermarlo anche a chi non ha impostato
`prefers-reduced-motion`. Sotto l'SVG c'è una `<label>` con una checkbox nativa "Ferma
l'animazione". La regola `.zootropio-box:has(input:checked) …` imposta `animation-play-state:
paused` (`:has()` è supportato da tutti i browser attuali). È nativa, accessibile da tastiera
e senza script. Con movimento ridotto il controllo è nascosto.

Alternative scartate:
- Fermare l'animazione dopo 5 secondi: conforme, ma si perde lo zootropio che gira.
- Pulsante play/pausa in JavaScript: contro il vincolo "JS solo se indispensabile".

### 3. Decorativa e dimensioni fisse
`<svg aria-hidden="true" focusable="false">` con `viewBox` fisso e larghezza con
`width: min(100%, var(--zootropio-size))`: l'altezza deriva dal `viewBox`, quindi niente
spostamento del layout.

### 4. Token
In `tokens.css` si aggiungono `--zootropio-size`, `--motion-zootropio-rotation` (durata di un
passo di fessure) e `--motion-zootropio-frame` (durata di un ciclo della stella). I colori
riusano i token esistenti (`--color-primary`, `--color-accent`, `--color-surface`,
`--color-text`) più un nuovo `--color-highlight` per la stella, assegnati con `fill` nello
`<style>` scoped. Nota: se un token di durata manca, `var()` rende non valido l'intero
shorthand `animation` e l'animazione resta ferma senza errori. Per questo la verifica
controlla le animazioni attive nel browser, non solo il CSS.

### 5. Movimento ridotto
`@media (prefers-reduced-motion: reduce) { animation: none }` sugli elementi animati. Le
posizioni di partenza sono quelle "a riposo", quindi l'illustrazione ferma è completa.

### 6. Verifica nel browser con Playwright in Docker
Sulla devbox non c'è un browser: si usa l'immagine ufficiale `mcr.microsoft.com/playwright`,
con `dist/` montata in sola lettura e servita da un piccolo server Node dentro il container,
senza porte pubblicate sull'host. Lo script (fuori dal repo, temporaneo) fa screenshot a
375px in due istanti e legge `document.getAnimations()` con e senza `reducedMotion: 'reduce'`.
Un test E2E permanente potrà arrivare con la CI.

## Risks / Trade-offs

- [Gli id SVG (`clipPath`, `linearGradient`) sono globali nel documento] → id con prefisso
  `zootropio-`. Il componente è usato una sola volta.
- [L'effetto "fessure che scorrono" è un'illusione e non una vera prospettiva] → accettabile
  per un'illustrazione segnaposto: la grafica definitiva arriverà da Claude Design.
- [Il movimento continuo può distrarre] → movimento lento, solo in home, fermo con
  `prefers-reduced-motion`.
