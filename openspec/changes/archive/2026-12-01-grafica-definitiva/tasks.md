## 1. Fondamenta

- [x] 1.1 Scaricare Fredoka variabile (latin, woff2) in `public/fonts/fredoka-latin-wght.woff2` con `public/fonts/OFL.txt`
- [x] 1.2 Riscrivere `src/styles/tokens.css`: palette della locandina, `@font-face` Fredoka, token dei titoli e dello zootropio
- [x] 1.3 Aggiornare `src/styles/global.css`: etichette strappate per `h1` e `main h2`, tipografia dei titoli, link e focus con i nuovi colori
- [x] 1.4 `BaseLayout.astro`: preload del font e prop `indicizzabile` (noindex sempre, niente canonical e `og:url` quando `false`)

## 2. Zootropio e hero

- [x] 2.1 Riscrivere `src/components/Zootropio.astro` (viewBox 640×440): interno con striscia di fotogrammi che scorre, parete frontale nera con fessure che scorrono, oblò con renna a 4 pose, perno, base, stella che brilla, freccia a gesso
- [x] 2.2 Mantenere pausa e `prefers-reduced-motion` su tutti gli elementi animati
- [x] 2.3 Creare `src/components/Hero.astro` (`h1` = `sito.nome`, sottotitolo = `evento.titolo`, zootropio; una colonna sotto 48rem, due da 48rem) e usarlo in `src/pages/index.astro` al posto di `<h1>` e `<Zootropio />`

## 3. Componenti

- [x] 3.1 `EventInfo.astro` a schede con icone SVG inline decorative; titolo del riquadro "Quando e dove" invece di `evento.titolo`
- [x] 3.2 `SiteHeader.astro` con il nuovo stile
- [x] 3.3 `LogoPlaceholder.astro` e fascia loghi nel `SiteFooter.astro` (organizzatori, partner, contributo)
- [x] 3.4 `src/pages/404.astro` con layout non indicizzabile e link alla home

## 4. Smoke test e documentazione

- [x] 4.1 `scripts/smoke-test.mjs`: `404.html` attesa, senza canonical e sempre con `noindex`
- [x] 4.2 `AGENTS.md`: nuovi componenti, font, come sostituire i loghi segnaposto

## 4b. Correzioni da review

- [x] 4.3 Striscia interna senza scatti: 12 fotogrammi da x=-20, scorrimento di 4 fotogrammi (un periodo delle pose); verificato confrontando i pixel a inizio e fine ciclo
- [x] 4.4 Smoke test: link alla home in `404.html` e presenza di `fonts/fredoka-latin-wght.woff2`; fallback delle iniziali nei loghi segnaposto

## 5. Verifica

- [x] 5.1 Contrasto dei token calcolato con uno script (tutte le coppie ≥ 4.5:1)
- [x] 5.2 Screenshot con Playwright in Docker a 375px e 1280px: home in due istanti, pausa, movimento ridotto, `/storia/`, 404; nessuno scroll orizzontale, nessuna richiesta esterna
- [x] 5.3 Peso dello zootropio (markup + CSS) sotto i 16 KB; keyframes solo `transform`/`opacity`
- [x] 5.4 `npm run build` e `npm run test:dist` (anche con `SITE_URL`) senza errori
- [x] 5.5 `npm run check` senza errori né warning
