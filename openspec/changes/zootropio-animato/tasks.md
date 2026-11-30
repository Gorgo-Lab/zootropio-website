## 1. Token

- [ ] 1.1 Aggiungere a `src/styles/tokens.css` `--zootropio-size`, `--motion-zootropio-rotation`, `--motion-zootropio-frame`

## 2. Componente

- [ ] 2.1 Creare `src/components/Zootropio.astro`: SVG inline (`aria-hidden="true"`, `focusable="false"`, `viewBox` fisso) con base, tamburo, `clipPath` e sfumatura con id prefissati `zootropio-`
- [ ] 2.2 Animare il gruppo delle fessure con traslazione orizzontale di un passo, in loop lineare (`--motion-zootropio-rotation`)
- [ ] 2.3 Aggiungere la stella dietro le fessure, animata a scatti con `steps()` (`--motion-zootropio-frame`)
- [ ] 2.4 Fermare le animazioni con `prefers-reduced-motion: reduce`, lasciando l'illustrazione completa
- [ ] 2.5 Stili scoped con soli token per colori, dimensioni e durate; keyframes solo su `transform`/`opacity`

## 3. Integrazione

- [ ] 3.1 Inserire `<Zootropio />` in `src/pages/index.astro` tra `<h1>` e `<EventInfo />`
- [ ] 3.2 Aggiornare la sezione "Struttura" di `AGENTS.md` con il nuovo componente

## 4. Verifica

- [ ] 4.1 Verificare in `dist/`: componente solo in `index.html`, nessuno `<script>` né riferimenti esterni, `aria-hidden="true"`, peso di markup e stile del componente sotto i 6 KB, `@keyframes` solo con `transform`/`opacity`, regola `prefers-reduced-motion` presente
- [ ] 4.2 Verificare il rendering statico dell'SVG convertendolo in PNG (strumento locale, se disponibile) per controllare la composizione
- [ ] 4.3 `npm run build` senza errori
- [ ] 4.4 `npm run check` senza errori né warning
