## Context

Sito statico Astro (`dist/`), Node fissato in `mise.toml`, flusso `develop` → `main`. La
produzione scelta è GitHub Pages su `zootropio.gorgolab.it` (repo `Gorgo-Lab/zootropio-website`).
Il sito legge `SITE_URL` da variabile d'ambiente al momento della build.

## Goals / Non-Goals

**Goals:** verifiche automatiche ripetibili da macchina pulita; deploy da `main` senza
passaggi a mano; nessun segreto.

**Non-Goals:** Dockerfile/compose (la produzione non è Docker: le regole della devbox
chiedono un compose che segua lo standard di produzione, e qui la produzione è un hosting
statico), test E2E nel browser in CI, preview per ogni PR.

## Decisions

### 1. Node da `mise.toml` con `jdx/mise-action`
La CI installa gli strumenti di `mise.toml` con `jdx/mise-action@v5`: una sola fonte di verità
per la versione di Node tra devbox e CI. Alternativa scartata: `actions/setup-node` con
`node-version: 26`, che duplica la versione e può divergere. `mise.toml` installa solo Node,
quindi il costo è basso; la cache è quella dell'action.

### 2. Smoke test in Node puro
`scripts/smoke-test.mjs` usa solo `node:fs` e `node:path`: legge ricorsivamente gli `.html` di
`dist/` e applica controlli con espressioni regolari mirate sui tag. Un parser HTML sarebbe
più robusto ma aggiunge una dipendenza; l'HTML è generato da Astro, quindi prevedibile. Il
flag `bozza` viene letto da `src/data/site.yaml` con una regex sulla riga `bozza:` (senza
parser YAML). Lo script elenca tutti i problemi e poi esce con codice 1.

### 3. Due workflow separati
- `ci.yml`: `pull_request` e `push` su `develop`/`main`; permessi `contents: read`;
  `concurrency` per ref con `cancel-in-progress`.
- `deploy.yml`: `push` su `main` e `workflow_dispatch`; job `build` (check, build con
  `SITE_URL: ${{ vars.SITE_URL }}`, smoke test, `actions/upload-pages-artifact@v5`) e job
  `deploy` (`actions/deploy-pages@v5`, environment `github-pages`); `concurrency: pages` senza
  cancellazione, come raccomandato da GitHub.

Su `main` girano entrambi: è voluto. La CI resta il controllo uniforme su ogni ref; il deploy
ripete le verifiche sulla build che pubblica davvero, che è diversa perché ha `SITE_URL`.

### 4. `SITE_URL` come variabile di repository
`vars.SITE_URL` (non un segreto, non scritta nel workflow) mantiene il principio "ciò che
cambia tra ambienti arriva da variabili". Se manca, il deploy fallisce subito con un messaggio
chiaro invece di pubblicare un sito senza canonical.

### 5. Dominio personalizzato senza file `CNAME`
Con il deploy tramite GitHub Actions il file `CNAME` nell'artefatto viene ignorato: il dominio
si imposta in Settings → Pages. Si documentano i passi una tantum: sorgente "GitHub Actions",
dominio `zootropio.gorgolab.it`, record DNS `CNAME zootropio → gorgo-lab.github.io`, "Enforce
HTTPS", variabile `SITE_URL=https://zootropio.gorgolab.it`.

**Environment `github-pages`.** Attivando Pages con GitHub Actions, GitHub crea l'environment
`github-pages` e di default permette il deploy solo dal branch di default del repo, che qui è
`develop`. Il deploy da `main` verrebbe rifiutato ("not allowed to deploy to github-pages due
to environment protection rules"). Tra i passi una tantum: Settings → Environments →
`github-pages` → Deployment branches, aggiungere `main` (ed eventualmente togliere
`develop`).

### 7. Trust di mise in CI
`mise.toml` ha una sezione `[env]`, quindi mise richiede che il file sia marcato come fidato.
Nei workflow si imposta `MISE_TRUSTED_CONFIG_PATHS: ${{ github.workspace }}` a livello di job,
così `jdx/mise-action` installa senza prompt.

### 8. `SITE_URL` sia nella build sia nello smoke test
Lo smoke test confronta il canonical con `SITE_URL`: nel job di deploy la variabile è
impostata a livello di job, così build e test vedono lo stesso valore.

### 6. Versioni delle action
Major correnti: `actions/checkout@v7`, `jdx/mise-action@v5`, `actions/configure-pages@v6`,
`actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`. Si fissa il major (prassi
comune per action ufficiali); il pin su SHA è più sicuro ma, per un sito temporaneo senza
segreti, aggiunge manutenzione senza un beneficio proporzionato.

## Risks / Trade-offs

- [Smoke test basato su regex] → limitato a controlli mirati su HTML generato; i falsi
  negativi sono possibili su markup insolito, ma il costo è zero dipendenze.
- [Configurazione Pages/DNS manuale] → passi documentati; finché non sono fatti il deploy
  fallisce o il dominio non risponde, senza effetti sul repo.
- [Sito pubblicato con `bozza: true`] → voluto: l'avviso e il `noindex` restano finché i dati
  non sono definitivi.
