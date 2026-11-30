## 1. Smoke test

- [x] 1.1 Creare `scripts/smoke-test.mjs` (solo moduli `node:`): pagine attese, nessun `DA VERIFICARE`, nessuna risorsa esterna (script, link, img, iframe, source, video; eccetto canonical), canonical coerente con `SITE_URL`, `noindex` coerente con `bozza`; elenco completo dei problemi e uscita con codice 1
- [x] 1.2 Aggiungere lo script `test:dist` in `package.json`

## 2. Workflow

- [x] 2.1 Creare `.github/workflows/ci.yml` (PR e push su `develop`/`main`, `contents: read`, `concurrency` con cancellazione, `jdx/mise-action` con `MISE_TRUSTED_CONFIG_PATHS`, `npm ci`, check, build, `test:dist`)
- [x] 2.2 Creare `.github/workflows/deploy.yml` (push su `main` e `workflow_dispatch`, permessi `contents: read`/`pages: write`/`id-token: write`, `concurrency: pages` senza cancellazione, `SITE_URL` e `MISE_TRUSTED_CONFIG_PATHS` a livello di job, controllo che `vars.SITE_URL` sia impostata, check, build con `SITE_URL`, `test:dist`, upload e deploy su Pages)

## 3. Documentazione

- [x] 3.1 Aggiornare `AGENTS.md`: comando `test:dist`, CI, flusso di rilascio `develop` → `main`, cartelle `.github/` e `scripts/`
- [x] 3.2 Aggiornare `README.md` con la configurazione una tantum di GitHub Pages, DNS, variabile `SITE_URL` e deployment branch `main` per l'environment `github-pages`

## 4. Verifica

- [x] 4.1 Verificare lo smoke test: passa sulla build corrente senza `SITE_URL` e con `SITE_URL=https://zootropio.gorgolab.it`; fallisce su copie di `dist/` alterate (pagina mancante, `DA VERIFICARE`, `<img>` esterna, canonical incoerente)
- [x] 4.2 Validare i workflow con `actionlint` (immagine Docker ufficiale `rhysd/actionlint`) e verificare che i comandi del job di CI passino in locale in sequenza (`npm ci`, check, build, `test:dist`)
- [x] 4.3 `npm run build` senza errori
- [x] 4.4 `npm run check` senza errori né warning
