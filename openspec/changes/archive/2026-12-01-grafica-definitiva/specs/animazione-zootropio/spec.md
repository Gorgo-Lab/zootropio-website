## MODIFIED Requirements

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
