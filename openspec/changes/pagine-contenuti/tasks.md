## 1. Dati

- [x] 1.1 Aggiornare in `src/data/site.yaml` le descrizioni degli organizzatori (Visioni d'Arte con la descrizione pubblica verificata, Gorgo Lab generica `# MOCK`) e sostituire il social mock con l'Instagram di Visioni d'Arte

## 2. Rimozione commenti

- [x] 2.0 Creare `src/lib/strip-comments.mjs` (plugin hast di Sätteri: visitor `comment` e `raw`, tipizzato con JSDoc), dichiarare `@astrojs/markdown-satteri` in `package.json` e registrarlo in `astro.config.mjs` con `markdown.processor: satteri({ hastPlugins: [stripComments] })`; verificare che un commento in linea e uno di blocco non arrivino in `dist/`

## 3. Testi

- [x] 3.1 Scrivere `home.md`: cosa faranno i bambini, come si svolge il pomeriggio, cosa portare, domande frequenti, cosa portano a casa; nessun dato già presente in `site.yaml`
- [x] 3.2 Scrivere `come-lo-abbiamo-costruito.md`: idea, progettazione, costruzione, come funziona, come si inseriscono i disegni, in sezioni con titolo
- [x] 3.3 Scrivere `storia.md`: nome, precursori, Horner 1834 e diffusione, visione del movimento, prassinoscopio, Muybridge, cinema
- [x] 3.4 Scrivere `chi-siamo.md`: una sezione per organizzatore, ruolo nel progetto, invito a contattarci (senza recapiti nel testo)
- [x] 3.5 Aggiungere `<!-- DA VERIFICARE: … -->` accanto a ogni affermazione non verificata e aggiornare le `description` del frontmatter (senza data o orari dell'evento: oggi `home.md` contiene "19 dicembre")

## 4. Stili e documentazione

- [x] 4.1 Aggiungere in `src/styles/global.css` gli stili per il contenuto Markdown (liste, blockquote, h2, hr) usando solo token
- [x] 4.2 Documentare in `AGENTS.md` (sezione "Modificare dati e testi") il marcatore `DA VERIFICARE`

## 5. Verifica

- [x] 5.1 Verificare che `dist/` non contenga `DA VERIFICARE` e che i `.md` non contengano data, orari, indirizzo o email di `site.yaml`
- [x] 5.2 `npm run build` senza errori
- [x] 5.3 `npm run check` senza errori né warning
