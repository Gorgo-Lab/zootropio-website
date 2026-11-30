## Why

Il sito deve essere online prima del 19 dicembre su `https://zootropio.gorgolab.it`, con un
processo ripetibile e senza passaggi a mano. Oggi tutte le verifiche (build, type check,
assenza di note interne e risorse esterne) sono manuali: un errore può arrivare in
produzione senza che nessuno se ne accorga.

## What Changes

- Smoke test senza dipendenze (`scripts/smoke-test.mjs`, `npm run test:dist`) su `dist/`:
  pagine attese presenti, nessun `DA VERIFICARE`, nessuna risorsa esterna, canonical coerente
  con `SITE_URL`, `noindex` coerente con il flag `bozza`.
- CI con GitHub Actions su ogni pull request e push verso `develop` e `main`: installazione con
  la versione di Node di `mise.toml`, `npm ci`, `npm run check`, `npm run build`,
  `npm run test:dist`.
- Deploy su GitHub Pages a ogni push su `main`: build con `SITE_URL` dalla variabile di
  repository `SITE_URL`, pubblicazione con le action ufficiali di Pages.
- Documentazione in `AGENTS.md` e `README.md`: flusso di rilascio (`develop` → `main`),
  configurazione una tantum di Pages e DNS.

Fuori scope: Dockerfile e compose (la produzione è GitHub Pages, non un server Docker),
test E2E nel browser, grafica.

## Capabilities

### New Capabilities

- `deploy-sito`: verifiche automatiche su ogni modifica e pubblicazione su GitHub Pages da
  `main`.

### Modified Capabilities

Nessuna.

## Impact

- Nuovi: `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`,
  `scripts/smoke-test.mjs`.
- Modificati: `package.json` (script `test:dist`), `AGENTS.md`, `README.md`.
- Configurazione esterna una tantum (manuale, documentata): Pages con sorgente "GitHub
  Actions", dominio personalizzato, record DNS `CNAME` di `zootropio.gorgolab.it` verso
  `gorgo-lab.github.io`, variabile di repository `SITE_URL`, `main` tra i deployment branch
  dell'environment `github-pages` (di default è ammesso solo il branch di default, `develop`).
