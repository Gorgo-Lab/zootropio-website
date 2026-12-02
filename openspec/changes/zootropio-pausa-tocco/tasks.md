## 1. Implementazione

- [x] 1.1 `Zootropio.astro`: contenitore `<label>` con checkbox e nome accessibile nascosti alla vista, SVG e suggerimento visibile solo al focus; rimuovere la casella visibile
- [x] 1.2 Stili: `cursor: pointer`, focus visibile sul contenitore con `:has(input:focus-visible)`, suggerimento al focus; con movimento ridotto checkbox `display: none`
- [x] 1.3 `tokens.css`: `--motion-zootropio-rotation: 0.75s`, `--motion-zootropio-frame: 0.4s`

## 2. Verifica

- [x] 2.1 Playwright in Docker: clic sullo zootropio → animazioni `paused`, secondo clic → `running`; Tab + Spazio → pausa con focus e suggerimento visibili; nessun controllo visibile a riposo; con movimento ridotto la checkbox non è raggiungibile
- [x] 2.2 `npm run build` e `npm run test:dist` senza errori
- [x] 2.3 `npm run check` senza errori né warning
