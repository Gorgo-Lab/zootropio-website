# animazione-zootropio Specification

## Purpose
Illustrazione animata dello zootropio in home: solo SVG e CSS, decorativa, con pausa senza JavaScript e ferma con movimento ridotto.
## Requirements
### Requirement: Zootropio animato in home
La home SHALL aprirsi con un hero in cui lo zootropio è l'elemento visivo principale: su
schermi stretti occupa tutta la larghezza del contenuto, sotto il titolo; da 48rem in su sta
accanto al titolo e occupa circa metà della larghezza. L'illustrazione, ispirata alla
locandina, SHALL mostrare:
- un tamburo nero con fessure verticali che scorrono, a simulare la rotazione;
- sulla parete interna posteriore, una striscia chiara con i fotogrammi di una renna con la
  sciarpa rossa, che scorre nel verso opposto alle fessure, in un loop senza scatti;
- in un oblò sulla parete frontale, la renna che corre a scatti su 4 fotogrammi (ciò che si
  vede guardando dentro lo zootropio);
- perno e base, una stella cometa dorata che brilla e una freccia "a gesso" che indica il verso
  di rotazione.

#### Scenario: Apertura della home
- **WHEN** si apre `/` con le impostazioni di movimento predefinite
- **THEN** l'hero mostra il titolo e lo zootropio animato prima del riquadro dell'evento

#### Scenario: Smartphone
- **WHEN** si apre `/` a 375px di larghezza
- **THEN** lo zootropio è largo quanto il contenuto e non c'è scroll orizzontale

#### Scenario: Altre pagine
- **WHEN** si apre una pagina diversa dalla home
- **THEN** l'illustrazione non è presente

### Requirement: Leggerezza
L'animazione SHALL essere realizzata con SVG inline e animazioni CSS su sole proprietà
`transform` e `opacity`. MUST NOT usare JavaScript, immagini raster, font o risorse esterne. Il
markup del componente più il suo CSS (inline o nel foglio generato da Astro) MUST pesare meno
di 16 KB non compressi.
L'illustrazione MUST avere proporzioni fisse, così da non spostare il contenuto durante il
caricamento.

#### Scenario: Nessuno script
- **WHEN** si ispeziona `dist/index.html`
- **THEN** non contiene elementi `<script>` aggiunti dal componente né riferimenti a file
  esterni per l'illustrazione

#### Scenario: Proprietà animate
- **WHEN** si leggono i `@keyframes` del componente
- **THEN** modificano solo `transform` od `opacity`

### Requirement: Movimento ridotto
Con `prefers-reduced-motion: reduce` l'illustrazione SHALL essere statica, ma comunque
visibile e completa (tamburo e figura).

#### Scenario: Preferenza di movimento ridotto
- **WHEN** il sistema dell'utente richiede movimento ridotto
- **THEN** nessuna animazione del componente è in esecuzione e l'illustrazione resta visibile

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

### Requirement: Illustrazione decorativa
L'illustrazione (l'SVG) SHALL essere decorativa: MUST essere nascosta alle tecnologie
assistive (`aria-hidden="true"`) e MUST NOT ricevere il focus, perché lo zootropio è già descritto dal
testo della pagina.

#### Scenario: Screen reader
- **WHEN** uno screen reader legge la home
- **THEN** non annuncia l'illustrazione

### Requirement: Stile da token
Colori e durate dell'animazione SHALL venire da custom properties definite in
`src/styles/tokens.css`.

#### Scenario: Cambio di velocità
- **WHEN** si cambia la durata di rotazione in `tokens.css`
- **THEN** lo zootropio gira alla nuova velocità senza modificare il componente

