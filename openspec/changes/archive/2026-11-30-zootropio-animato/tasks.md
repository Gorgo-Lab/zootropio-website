## 1. Token

- [x] 1.1 Aggiungere a `src/styles/tokens.css` `--zootropio-size`, `--motion-zootropio-rotation`, `--motion-zootropio-frame`

## 2. Componente

- [x] 2.1 Creare `src/components/Zootropio.astro`: SVG inline (`aria-hidden="true"`, `focusable="false"`, `viewBox` fisso) con base, tamburo, `clipPath` e sfumatura con id prefissati `zootropio-`
- [x] 2.2 Animare il gruppo delle fessure con traslazione orizzontale di un passo, in loop lineare (`--motion-zootropio-rotation`)
- [x] 2.3 Aggiungere la stella dietro le fessure, animata a scatti con `steps()` (`--motion-zootropio-frame`)
- [x] 2.4 Fermare le animazioni con `prefers-reduced-motion: reduce`, lasciando l'illustrazione completa
- [x] 2.6 Aggiungere sotto l'SVG il controllo "Ferma l'animazione" (checkbox nativa con label, `:has(input:checked)` → `animation-play-state: paused`), nascosto con movimento ridotto; passo delle fessure passato al CSS come `--zootropio-passo`
- [x] 2.5 Stili scoped con soli token per colori, dimensioni e durate; keyframes solo su `transform`/`opacity`

## 3. Integrazione

- [x] 3.1 Inserire `<Zootropio />` in `src/pages/index.astro` tra `<h1>` e `<EventInfo />`
- [x] 3.2 Aggiornare la sezione "Struttura" di `AGENTS.md` con il nuovo componente
- [x] 3.3 Correggere in `EventInfo.astro` lo spazio mancante tra data e orario ("2026,dalle": JSX collassa lo spazio dopo `</time>,`), emerso dagli screenshot

## 4. Verifica

- [x] 4.1 Verificare in `dist/`: componente solo in `index.html`, nessuno `<script>` né riferimenti esterni, `aria-hidden="true"`, peso di markup + CSS del componente (inline o in `dist/_astro/*.css`) sotto i 6 KB, `@keyframes` solo con `transform`/`opacity`, regola `prefers-reduced-motion` presente
- [x] 4.2 Verificare il rendering con Playwright in Docker (immagine ufficiale `mcr.microsoft.com/playwright`, `dist/` servita con un server HTTP dentro il container, nessuna porta pubblicata): screenshot della home a 375px in due istanti diversi (le fessure e la stella si spostano) e con `reducedMotion: 'reduce'` (`document.getAnimations()` vuoto, illustrazione visibile, controllo di pausa nascosto); controllo di pausa raggiunto con Tab, attivato con Spazio, animazioni in stato `paused` e trasformazione ferma. Script di verifica nello scratchpad, non nel repo
- [x] 4.3 `npm run build` senza errori
- [x] 4.4 `npm run check` senza errori né warning
