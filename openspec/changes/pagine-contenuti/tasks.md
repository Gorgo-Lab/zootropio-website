## 1. Dati

- [ ] 1.1 Aggiornare in `src/data/site.yaml` le descrizioni degli organizzatori (Visioni d'Arte con la descrizione pubblica verificata, Gorgo Lab generica `# MOCK`) e sostituire il social mock con l'Instagram di Visioni d'Arte

## 2. Testi

- [ ] 2.1 Scrivere `home.md`: cosa faranno i bambini, come si svolge il pomeriggio, cosa portare, domande frequenti, cosa portano a casa; nessun dato già presente in `site.yaml`
- [ ] 2.2 Scrivere `come-lo-abbiamo-costruito.md`: idea, progettazione, costruzione, come funziona, come si inseriscono i disegni, in sezioni con titolo
- [ ] 2.3 Scrivere `storia.md`: nome, precursori, Horner 1834 e diffusione, visione del movimento, prassinoscopio, Muybridge, cinema
- [ ] 2.4 Scrivere `chi-siamo.md`: una sezione per organizzatore, ruolo nel progetto, invito a contattarci (senza recapiti nel testo)
- [ ] 2.5 Aggiungere `<!-- DA VERIFICARE: … -->` accanto a ogni affermazione non verificata e aggiornare le `description` del frontmatter

## 3. Stili e documentazione

- [ ] 3.1 Aggiungere in `src/styles/global.css` gli stili per il contenuto Markdown (liste, blockquote, h2, hr) usando solo token
- [ ] 3.2 Documentare in `AGENTS.md` (sezione "Modificare dati e testi") il marcatore `DA VERIFICARE`

## 4. Verifica

- [ ] 4.1 Verificare che `dist/` non contenga `DA VERIFICARE` e che i `.md` non contengano data, orari, indirizzo o email di `site.yaml`
- [ ] 4.2 `npm run build` senza errori
- [ ] 4.3 `npm run check` senza errori né warning
