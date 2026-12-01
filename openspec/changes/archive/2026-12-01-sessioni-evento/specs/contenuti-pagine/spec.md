## MODIFIED Requirements

### Requirement: Contenuto di "Chi siamo"
`chi-siamo.md` SHALL presentare gli organizzatori (Martelab Gorgonzola, Visioni d'Arte ETS) e
il loro ruolo nel progetto, citare chi sostiene o ospita l'iniziativa (Città di Gorgonzola,
Ca' Busca) e invitare a contattarli. I recapiti MUST NOT essere scritti nel testo: sono nel
footer, che li legge dal file dati.

#### Scenario: Organizzatori presentati
- **WHEN** si apre `/chi-siamo/`
- **THEN** la pagina ha una sezione per ciascun organizzatore

#### Scenario: Nome dell'organizzatore
- **WHEN** si cerca "Gorgo Lab" in `src/content/pages/` e `src/data/site.yaml`
- **THEN** non si trova
