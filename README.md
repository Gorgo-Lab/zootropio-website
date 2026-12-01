# Zootropio di Natale — sito web

Sito statico (Astro) dello zootropio di Natale costruito al Martelab Gorgonzola con
l'associazione Visioni d'Arte ETS, per il laboratorio creativo di animazione per bambini
(19 dicembre 2026 e 9 gennaio 2027). Online su https://zootropio.gorgolab.it.

## Avvio rapido

Requisiti: [mise](https://mise.jdx.dev) (installa la versione di Node fissata in `mise.toml`).

```sh
mise install
npm install
npm run dev      # http://127.0.0.1:4321
```

Dalla devbox remota: `ssh -L 4321:127.0.0.1:4321 <devbox>` e apri http://localhost:4321 sul Mac.

Altri comandi e convenzioni: vedi [AGENTS.md](AGENTS.md).

## Pubblicazione

Il sito è pubblicato su GitHub Pages a ogni push su `main` (workflow
`.github/workflows/deploy.yml`), dopo check, build e smoke test. Per rilasciare: PR da
`develop` a `main`.

### Configurazione una tantum

1. **Settings → Pages**: Source = *GitHub Actions*; Custom domain = `zootropio.gorgolab.it`;
   poi, quando il certificato è pronto, *Enforce HTTPS*.
2. **DNS di gorgolab.it**: record `CNAME` da `zootropio` a `gorgo-lab.github.io`.
3. **Settings → Secrets and variables → Actions → Variables**: variabile di repository
   `SITE_URL` = `https://zootropio.gorgolab.it`.
4. **Settings → Environments → github-pages → Deployment branches**: aggiungere `main`. Di
   default è ammesso solo il branch di default del repo (`develop`), e il deploy da `main`
   verrebbe rifiutato.
5. Facoltativo: **Settings → Branches**, regola su `develop` e `main` che richiede il job
   `CI / verifica` prima del merge.
