# contenuti-pagine Specification

## Purpose
Contenuto minimo delle pagine, rivolto ai genitori, e marcatura delle affermazioni non verificate con commenti `DA VERIFICARE` che non vengono pubblicati.
## Requirements
### Requirement: Contenuto della home
`home.md` SHALL spiegare ai genitori, sotto il riquadro dell'evento: cosa faranno i bambini
(disegnare una striscia animata da inserire nello zootropio), chi li accompagna, come si svolge
il laboratorio, cosa portare o non portare, se i genitori possono restare, e cosa succede dopo
il laboratorio (lo zootropio resta alla Biblioteca civica "Franco Galato", a disposizione dei
bambini). Il testo MUST NOT ripetere data, orari, luogo dell'evento, costo o contatti, che
vengono dal file dati.

#### Scenario: Nessun dato duplicato
- **WHEN** si cercano in `src/content/pages/*.md` (corpo e frontmatter) la data dell'evento,
  gli orari, l'indirizzo o l'email di contatto presenti in `src/data/site.yaml`
- **THEN** non si trovano

#### Scenario: Domande dei genitori
- **WHEN** un genitore legge la home
- **THEN** trova una sezione su cosa portare e una sezione con risposte alle domande
  frequenti

#### Scenario: Dopo il laboratorio
- **WHEN** un genitore legge le domande frequenti
- **THEN** trova dove resterà lo zootropio: Biblioteca civica "Franco Galato", via Montenero
  30, Gorgonzola

### Requirement: Contenuto di "Come l'abbiamo costruito"
`come-lo-abbiamo-costruito.md` SHALL descrivere il progetto dello zootropio di Natale a un
pubblico non tecnico: idea, fasi di progettazione e costruzione nel makerspace, principio di
funzionamento, e come i disegni dei bambini vengono inseriti.

#### Scenario: Fasi del progetto
- **WHEN** si apre `/come-lo-abbiamo-costruito/`
- **THEN** la pagina presenta le fasi in sezioni con titolo

### Requirement: Contenuto di "Un po' di storia"
`storia.md` SHALL dare cenni storici sullo zootropio e sui giocattoli ottici: origine del
nome, invenzione e diffusione nell'Ottocento, principio della visione del movimento, legame
con la nascita del cinema e dell'animazione. Le informazioni MUST essere storicamente
corrette e prudenti sulle date incerte.

#### Scenario: Cenni storici
- **WHEN** si apre `/storia/`
- **THEN** la pagina cita almeno l'origine greca del nome, William George Horner (1834) e il
  passaggio dallo zootropio al cinema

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

### Requirement: Marcatura delle affermazioni non verificate
Ogni affermazione dei testi non verificata con una fonte o con gli organizzatori SHALL essere
accompagnata da un commento `<!-- DA VERIFICARE: <motivo> -->`. Nessun commento HTML scritto
nei file Markdown MUST comparire nelle pagine generate.

#### Scenario: Marcatori non pubblicati
- **WHEN** si esegue `npm run build`
- **THEN** nessun file in `dist/` contiene `DA VERIFICARE`

#### Scenario: Commento in linea
- **WHEN** un paragrafo contiene `Testo.<!-- nota -->`
- **THEN** la pagina generata contiene `Testo.` ma non `nota`

#### Scenario: Elenco dei punti da verificare
- **WHEN** si esegue `grep -rn "DA VERIFICARE" src/content/pages`
- **THEN** si ottiene l'elenco completo dei punti da confermare

