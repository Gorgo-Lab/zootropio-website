# AGENTS.md — zootropio-website

Sito statico Astro dello "Zootropio di Natale" (Gorgo Lab + Visioni d'Arte ETS), rivolto ai
genitori dei bambini del workshop del 19 dicembre. Contesto completo, stack e vincoli in
`openspec/config.yaml` (campo `context`).

## Ambiente

- Node fissato in `mise.toml` (Node 26 LTS); package manager **npm**. Prima volta:
  `mise install && npm install`.
- Variabili d'ambiente in `mise.toml` `[env]`: `ASTRO_PORT` (porta di dev/preview),
  `ASTRO_TELEMETRY_DISABLED=1`. Override personali in `mise.local.toml` (ignorato da git).
- Devbox remota senza browser: dev server e preview ascoltano **solo su 127.0.0.1**
  (impostato in `astro.config.mjs`). Non usare mai `--host` né `0.0.0.0`. Dal Mac:
  `ssh -L 4321:127.0.0.1:4321 <devbox>`.

## Comandi

| Comando           | Cosa fa                                                        |
| ----------------- | -------------------------------------------------------------- |
| `npm run dev`     | Dev server su `127.0.0.1:$ASTRO_PORT`                          |
| `npm run build`   | Build statica in `dist/`                                       |
| `npm run preview` | Serve `dist/` su `127.0.0.1:$ASTRO_PORT`                       |
| `npm run check`   | Type check di file `.astro`/`.ts` (`astro check`, TS strict)   |

Per lanciare il dev server da agente usa la modalità background:
`npx astro dev --background`, poi `npx astro dev status|logs|stop`.

Prima di ogni commit di implementazione `npm run build` e `npm run check` devono passare
senza errori.

## Struttura

```
astro.config.mjs     configurazione Astro (host/porta del server)
mise.toml            versione di Node e variabili d'ambiente
public/              file statici serviti così come sono (favicon, immagini)
src/pages/           route del sito (un file = una pagina)
openspec/            specifiche (specs/) e change in corso/archiviate (changes/)
.claude/             skill e comandi OpenSpec per Claude Code
```

Aggiorna questa sezione quando una change introduce nuove cartelle (contenuti Markdown,
file dei metadati del sito, layout, stili).

## Convenzioni

- Italiano per contenuti, documentazione, specifiche e messaggi di commit; niente trailer di
  attribuzione nei commit.
- Nessuna dipendenza esterna a runtime (CDN, font remoti, analytics, embed): tutto è servito
  dal sito. Nessuna integrazione Astro o dipendenza npm nuova senza motivarla nella change.
- Contenuti in Markdown, un file per pagina; informazioni e metadati del sito in un unico file
  dedicato. Il codice non contiene testi o dati dell'evento scritti a mano.
- CSS senza framework, con design token (custom properties) separati dalla struttura: la
  grafica definitiva sarà sostituita in blocco.
- JavaScript solo se indispensabile; animazioni leggere e rispettose di
  `prefers-reduced-motion`.
- HTML semantico, accessibile, mobile first.

## Workflow (OpenSpec)

- `develop` è il branch di default e di integrazione; `main` è per le release.
- Una branch per change, creata da `develop` (`change/<nome-change>`), PR verso `develop`.
- Ciclo: `/opsx:propose` → preflight → `/opsx:apply` → `/naico-review` → `/opsx:archive`.

## Documentazione

- Astro: https://docs.astro.build (routing, componenti, content collections, styling).
