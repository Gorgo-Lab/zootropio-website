## Context

`site.yaml` descrive un evento con una sola data, un intervallo orario e un luogo;
`EventInfo.astro` li mostra in un `<dl>`. La locandina richiede più sessioni (due date, due
luoghi), più turni nella stessa giornata e un orario solo descrittivo per gennaio.

## Goals / Non-Goals

**Goals:** modello dati che rappresenti la locandina senza forzature; validazione che
impedisca errori di inserimento; riquadro leggibile da smartphone.

**Non-Goals:** grafica a schede (change `grafica-definitiva`), prenotazione per turno,
calendario `.ics`.

## Decisions

### 1. `sessioni` come lista, turni o orario descrittivo
```yaml
sessioni:
  - data: "2026-12-19"
    turni:
      - { inizio: "14:00", fine: "15:30" }
      - { inizio: "15:45", fine: "17:15" }
    luogo: { nome: Lab 4 }
  - data: "2027-01-09"
    orario: pomeriggio
    luogo: { nome: "Sala conferenze nuova, Ca' Busca" }
```
`turni` e `orario` sono **mutuamente esclusivi** ed è obbligatorio esattamente uno dei due
(`superRefine` sulla sessione): non c'è ambiguità su cosa compare nel riquadro. Un `EventInfo`
che riceve una sessione con turni mostra solo i turni, altrimenti l'orario descrittivo. L'indirizzo del luogo è
facoltativo perché la locandina non lo riporta.

Alternativa scartata: un campo testo libero unico per data e orario. Si perderebbero `<time>`
e la validazione.

### 2. Validazioni nello schema
`superRefine` a livello di sessione (turno con `fine > inizio`, turni in ordine e non
sovrapposti, confronto lessicografico su `HH:MM`) e di lista (date strettamente crescenti,
confronto lessicografico su `AAAA-MM-GG`). Ogni errore porta un `path` preciso (es.
`evento.sessioni.0.turni.1`), che Astro mostra nel messaggio di build.

### 3. Formattazione
`src/lib/format.ts`: nuova `formatTurni(turni)` → "14:00–15:30 e 15:45–17:15" (trattino
lungo, "e" prima dell'ultimo, virgole tra gli altri). `formatOrario` viene rimossa (l'unico
uso è `EventInfo`). `formatDataEstesa` resta invariata.

### 4. Riquadro
`EventInfo.astro`: la voce "Quando/Dove" diventa un elenco `<ul>` di sessioni; ogni sessione
mostra data (`<time>`), orario e luogo su righe separate. Le voci Per chi / Costo /
Prenotazione restano nel `<dl>`. Gli stili restano provvisori: la grafica a schede arriverà
dopo.

### 5. Partner e contributo nel footer
Due liste facoltative (`partner`, `contributo`) con `nome` e `url` facoltativo; il footer le
mostra sotto gli organizzatori come "In collaborazione con" e "Con il contributo di". Un ente
senza URL è testo semplice. Lo stesso vale per gli organizzatori (URL ora facoltativo).

### 6. Contenuti
- Solo fatti della locandina come verificati: organizzatori, date, turni, luoghi, mutoscopio,
  "colorarle, comporle in collage oppure inventarle da zero".
- Ciò che non c'è (indirizzo di Lab 4, URL di Martelab, contatti, età, costo, modalità di
  prenotazione) resta `# MOCK` o `DA VERIFICARE`.
- In `storia.md` un paragrafo sul mutoscopio, con formulazione prudente sulle date.

### 7. Smoke test sulle sessioni
`scripts/smoke-test.mjs` estrae da `site.yaml` le date delle sessioni (regex sulle righe
`- data:`) e verifica che `index.html` contenga ogni `datetime` corrispondente: una regressione
del riquadro che perde una data fa fallire la CI. Le validazioni dello schema restano verificate
a mano (casi elencati nei task): rischio accettato per un sito temporaneo.

## Risks / Trade-offs

- [Schema incompatibile con il `site.yaml` precedente] → il file viene migrato nella stessa
  change; non esistono altre copie.
- [Lab 4 senza indirizzo] → indirizzo facoltativo, commento `# DA VERIFICARE` nel YAML.
