# animazione-zootropio Specification

## Purpose
Illustrazione animata dello zootropio in home: solo SVG e CSS, decorativa, con pausa senza JavaScript e ferma con movimento ridotto.
## Requirements
### Requirement: Zootropio animato in home
La home SHALL mostrare, tra il titolo e il riquadro dell'evento, un'illustrazione di uno
zootropio in cui il tamburo appare in rotazione continua e una figura visibile attraverso le
fessure si muove a scatti, come i fotogrammi di una striscia animata.

#### Scenario: Apertura della home
- **WHEN** si apre `/` con le impostazioni di movimento predefinite
- **THEN** l'illustrazione è visibile sopra il riquadro dell'evento e animata

#### Scenario: Altre pagine
- **WHEN** si apre una pagina diversa dalla home
- **THEN** l'illustrazione non è presente

### Requirement: Leggerezza
L'animazione SHALL essere realizzata con SVG inline e animazioni CSS su sole proprietà
`transform` e `opacity`. MUST NOT usare JavaScript, immagini raster, font o risorse esterne. Il
markup del componente più il suo CSS (inline o nel foglio generato da Astro) MUST pesare meno
di 6 KB non compressi.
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
Poiché il movimento è continuo e dura più di 5 secondi (WCAG 2.2.2), sotto l'illustrazione SHALL
esserci un controllo nativo "Ferma l'animazione" (checkbox con etichetta), raggiungibile da
tastiera, che mette in pausa tutte le animazioni del componente senza JavaScript. Con
`prefers-reduced-motion: reduce` il controllo MUST essere nascosto, perché non c'è nulla da
fermare.

#### Scenario: Pausa da tastiera
- **WHEN** l'utente raggiunge il controllo con Tab e lo attiva con la barra spaziatrice
- **THEN** le animazioni del componente sono in pausa e l'illustrazione resta visibile

#### Scenario: Movimento ridotto
- **WHEN** il sistema dell'utente richiede movimento ridotto
- **THEN** il controllo di pausa non è visibile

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

