## MODIFIED Requirements

### Requirement: Contenuto di "Chi siamo"
`chi-siamo.md` SHALL presentare gli organizzatori, cioè Martelab Gorgonzola (l'associazione che
co-gestisce il Gorgo Lab, il makerspace di Gorgonzola) e Visioni d'Arte ETS, con il loro ruolo
nel progetto. SHALL citare chi ospita e sostiene l'iniziativa (Ca' Busca, Città di Gorgonzola) e
invitare a contattarli. I recapiti MUST NOT essere scritti nel testo: sono nel footer, che li
legge dal file dati.

#### Scenario: Organizzatori presentati
- **WHEN** si apre `/chi-siamo/`
- **THEN** la pagina ha una sezione per ciascun organizzatore

#### Scenario: Martelab e Gorgo Lab
- **WHEN** si apre `/chi-siamo/`
- **THEN** la sezione su Martelab spiega che l'associazione co-gestisce il Gorgo Lab
