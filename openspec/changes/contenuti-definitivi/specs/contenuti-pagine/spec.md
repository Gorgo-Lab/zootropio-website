## MODIFIED Requirements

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
