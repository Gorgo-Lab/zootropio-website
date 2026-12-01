## MODIFIED Requirements

### Requirement: Layout comune
Tutte le pagine SHALL usare un unico layout con: `<html lang>` dalla lingua del file dati,
header con nome del sito e navigazione, `<main>` con il contenuto, footer con organizzatori
(nome e, se presente, link), partner e contributo (righe "In collaborazione con" e "Con il
contributo di", solo se le liste non sono vuote) e contatti. Il layout SHALL includere un link
"Salta al contenuto" verso il `<main>`.

#### Scenario: Struttura di una pagina
- **WHEN** si apre una qualsiasi pagina generata
- **THEN** contiene un solo `<header>`, un solo `<main>`, un solo `<footer>` e `lang="it"`

#### Scenario: Ente senza URL
- **WHEN** un organizzatore, partner o ente di contributo non ha `url`
- **THEN** il footer mostra il suo nome come testo semplice, senza link

#### Scenario: Liste vuote
- **WHEN** `partner` è vuoto o assente
- **THEN** il footer non mostra la riga "In collaborazione con"
