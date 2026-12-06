## Context

`EventInfo.astro` mostra schede delle sessioni e un `<dl>` con età, costo, posti e
prenotazione. Il testo di prenotazione (`site.yaml`) usa il segnaposto `{email}` e contiene una
frase scritta a mano sul 9 gennaio. Vincoli: niente JavaScript se evitabile, accessibilità AA,
mobile first, dati solo nel file dati.

## Goals / Non-Goals

**Goals:** un invito all'iscrizione evidente; dialog accessibile senza JavaScript; email
utilizzabile sia con il client di posta sia copiando l'indirizzo.

**Non-Goals:** modulo online, invio automatico, pulsante "copia" (richiederebbe JavaScript).

## Decisions

### 1. Popover API invece di `<dialog>` modale
`<dialog>.showModal()` richiede JavaScript; le "invoker commands" (`command="show-modal"`) sono
troppo recenti per gli iPhone non aggiornati dei genitori. La Popover API (Baseline dal 2024)
funziona solo con HTML:
- `<button popovertarget="iscrizione">` apre;
- `<div id="iscrizione" popover="auto" role="dialog" aria-labelledby>` è il dialog;
- `popover="auto"` dà chiusura con Esc e con tocco fuori, e il ritorno del focus al pulsante;
- il pulsante "Chiudi" usa `popovertargetaction="hide"`; l'attributo `autofocus` sul pulsante
  "Scrivi l'email" porta il focus nel dialog all'apertura.
Il popover non rende inerte il resto della pagina (non è modale): è accettabile perché il
contenuto è breve, la chiusura è immediata e il focus parte dentro il dialog.

Fallback: dove la Popover API non esiste l'attributo `popover` è ignorato. Lo stile
"sovrapposto" (posizione fissa, `::backdrop`) è applicato solo dentro
`@supports selector(:popover-open)`; altrimenti il contenuto appare nella pagina sotto il
pulsante, come una normale scheda.

### 2. Contenuto generato dai dati
- Sessioni con `iscrizioni_aperte: true`: data (`formatDataEstesa`), turni (`formatTurni`) o
  orario, luogo e indirizzo.
- Testo di prenotazione con `{email}` sostituito da un link `mailto:` (come nel riquadro):
  l'indirizzo resta leggibile e copiabile anche senza client di posta.
- Sessioni senza iscrizioni aperte: frase generata "Per <data> le iscrizioni apriranno più
  avanti." (anche nel riquadro, al posto della frase scritta a mano sul 9 gennaio).
- `mailto:`: `subject` = `prenotazione.oggetto`; `body` = traccia "Nome del bambino:",
  "Età:", "Telefono:" e, se le sessioni aperte hanno più turni, "Turno scelto (…)" con i turni;
  codificati con `encodeURIComponent` e righe separate da `%0D%0A` (RFC 6068). Funzione
  `mailtoIscrizione()` in `src/lib/format.ts`.

### 3. Stile
Scheda `--color-surface` con `--shadow-paper`, larghezza `min(32rem, 100% - 2 × gutter)`,
titolo `h2` con lo stile dei titoli di sezione (etichetta verde, ereditata da `main h2`: il
dialog sta dentro `<main>`; margine superiore annullato), `::backdrop` scuro semitrasparente, pulsanti con
area ≥ 44 px. Pulsante principale rosso (`--color-primary`, testo bianco 6,65:1), secondario a
contorno. Leggera comparsa (`opacity` + `translate`) disattivata con movimento ridotto.

### 4. Etichette nel file dati
`prenotazione.pulsante` ("Iscriviti, è gratis": dipende dal costo, quindi è un dato) e
`prenotazione.oggetto`. "Scrivi l'email" e "Chiudi" sono etichette d'interfaccia nel componente.

### 5. Casi limite
- Nessuna sessione con `iscrizioni_aperte: true` → pulsante e dialog non vengono generati (il
  riquadro mostra comunque il testo di prenotazione e le frasi "apriranno più avanti").
- Il dialog è pensato per l'iscrizione via email: se un giorno `prenotazione.url` (modulo
  online) fosse valorizzato, il riquadro mostrerebbe il link ma il dialog resterebbe sull'email;
  andrebbe rivisto in quel momento.
- Lo schema impone `{email}` nel testo quando non c'è `url`: l'indirizzo compare sempre in
  chiaro, anche per chi non ha un client di posta.
- Focus all'apertura su "Scrivi l'email" (`autofocus`): è la prima azione, scelta comune per
  dialog brevi; il titolo è comunque annunciato tramite `aria-labelledby`.

### 6. Verifica
Il comportamento a runtime (apertura, focus, Esc, tocco fuori, "Chiudi", ritorno del focus,
`mailto`) è verificato a mano con uno script Playwright temporaneo in Docker, non versionato,
come per le change precedenti. In CI lo smoke test controlla la struttura statica: pulsante,
dialog con ruolo e link `mailto:` all'email dei contatti.

## Risks / Trade-offs

- [`mailto:` senza client configurato non fa nulla] → l'indirizzo è scritto in chiaro e la frase
  spiega cosa scrivere: il testo da solo basta.
- [Popover non modale] → vedi decisione 1.
- [Fallback inline su browser vecchi] → contenuto comunque leggibile; il pulsante in quel caso
  non fa nulla, ma il contenuto è subito sotto.
