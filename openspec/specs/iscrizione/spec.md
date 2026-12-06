# iscrizione Specification

## Purpose
Pulsante "Iscriviti" e dialog di iscrizione senza JavaScript (Popover API): date con iscrizioni aperte, cosa scrivere, email in chiaro e link precompilato.
## Requirements
### Requirement: Pulsante di iscrizione
Quando almeno una sessione ha `iscrizioni_aperte: true`, il riquadro dell'evento in home SHALL
mostrare, centrato sotto le schede delle date, un pulsante con l'etichetta
`evento.prenotazione.pulsante` (es. "Iscriviti, è gratis") che apre il dialog di iscrizione. Il pulsante MUST essere un `<button>` nativo, raggiungibile da tastiera,
con area di tocco di almeno 44×44 px.

#### Scenario: Apertura
- **WHEN** l'utente tocca o clicca il pulsante, oppure lo attiva con Invio o Spazio
- **THEN** si apre il dialog di iscrizione

#### Scenario: Nessuna data con iscrizioni aperte
- **WHEN** nessuna sessione ha `iscrizioni_aperte: true`
- **THEN** il pulsante e il dialog non compaiono

### Requirement: Dialog di iscrizione
Il dialog SHALL essere realizzato senza JavaScript (Popover API di HTML, `popover="auto"`) con
ruolo `dialog` e titolo collegato via `aria-labelledby`, nello stile del sito (scheda di carta,
titolo a etichetta). SHALL mostrare:
- ogni sessione con `iscrizioni_aperte: true`: data estesa, turni o orario, luogo;
- il testo di prenotazione, con l'email dei contatti scritta in chiaro e cliccabile;
- un pulsante "Scrivi l'email" che apre un link `mailto:` all'email dei contatti, con oggetto
  `evento.prenotazione.oggetto` e una traccia del messaggio con nome, età, telefono e, se ci sono
  più turni, il turno scelto con l'elenco dei turni;
- per ogni sessione senza iscrizioni aperte, la frase "Per <data estesa> le iscrizioni
  apriranno più avanti.";
- un pulsante "Chiudi".
Il dialog MUST chiudersi con "Chiudi", con Esc e toccando fuori, e alla chiusura il focus MUST
tornare al pulsante di apertura. All'apertura il focus MUST andare dentro il dialog.

#### Scenario: Contenuto
- **WHEN** il dialog è aperto e la sessione del 2026-12-19 ha `iscrizioni_aperte: true`
- **THEN** il dialog mostra "sabato 19 dicembre 2026", i turni "14:00–15:30 e 15:45–17:15", il
  luogo e l'indirizzo email in chiaro

#### Scenario: Email precompilata
- **WHEN** l'utente tocca "Scrivi l'email"
- **THEN** si apre il client di posta con destinatario, oggetto e traccia del messaggio
  compilati

#### Scenario: Chiusura
- **WHEN** l'utente preme "Chiudi", Esc o tocca fuori dal dialog
- **THEN** il dialog si chiude e il focus torna al pulsante "Iscriviti, è gratis"

#### Scenario: Iscrizioni non ancora aperte
- **WHEN** la sessione del 2027-01-09 non ha `iscrizioni_aperte: true`
- **THEN** il dialog dice "Per sabato 9 gennaio 2027 le iscrizioni apriranno più avanti."

#### Scenario: Browser senza Popover API
- **WHEN** il browser non supporta la Popover API
- **THEN** il contenuto del dialog compare nella pagina sotto il pulsante, leggibile e senza
  sovrapporsi al resto

### Requirement: Movimento ridotto nel dialog
L'eventuale animazione di apertura del dialog MUST essere disattivata con
`prefers-reduced-motion: reduce`.

#### Scenario: Movimento ridotto
- **WHEN** il sistema richiede movimento ridotto
- **THEN** il dialog appare senza animazioni

