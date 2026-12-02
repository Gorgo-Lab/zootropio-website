## MODIFIED Requirements

### Requirement: Pausa dell'animazione
L'illustrazione stessa SHALL fare da controllo di pausa, senza JavaScript, perché il movimento
è continuo e dura più di 5 secondi (WCAG 2.2.2): un tocco o un clic sullo zootropio mette in
pausa tutte le animazioni del componente e un secondo tocco le riavvia. Il controllo è una
checkbox nativa nascosta alla vista con nome accessibile "Ferma l'animazione dello zootropio",
raggiungibile con Tab; quando ha il focus, lo zootropio MUST mostrare un indicatore di focus e
il suggerimento "Premi Spazio per fermare o avviare". Nessuna casella o testo di controllo
MUST essere visibile senza focus. Con `prefers-reduced-motion: reduce` il controllo MUST NOT
essere raggiungibile, perché non c'è nulla da fermare.

#### Scenario: Pausa al tocco
- **WHEN** l'utente tocca o clicca lo zootropio
- **THEN** le animazioni del componente sono in pausa e l'illustrazione resta visibile; un
  secondo tocco le riavvia

#### Scenario: Pausa da tastiera
- **WHEN** l'utente raggiunge lo zootropio con Tab e preme la barra spaziatrice
- **THEN** il focus è visibile, compare il suggerimento e le animazioni vanno in pausa

#### Scenario: Nessun controllo visibile
- **WHEN** si apre la home senza interagire
- **THEN** sotto lo zootropio non c'è nessuna casella né testo di controllo

#### Scenario: Movimento ridotto
- **WHEN** il sistema dell'utente richiede movimento ridotto
- **THEN** il controllo di pausa non è raggiungibile con Tab
