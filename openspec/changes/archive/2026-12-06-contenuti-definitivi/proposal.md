## Why

Gli organizzatori hanno chiuso quasi tutti i punti aperti: le fasi del laboratorio e la frase
sulle foto vanno bene così, lo zootropio resterà alla Biblioteca civica "Franco Galato" e per
Martelab basta un rimando al sito del Gorgo Lab. Tutti i dati pratici dell'evento sono reali,
quindi l'avviso "Informazioni provvisorie" è ormai fuorviante e il `noindex` impedisce ai
genitori di trovare il sito a pochi giorni dall'evento.

## What Changes

- Home:
  - "E dopo il laboratorio?" indica la Biblioteca civica "Franco Galato" (via Montenero 30,
    Gorgonzola);
  - rimossi i marcatori `DA VERIFICARE` su scaletta e foto, confermate così come sono.
- "Chi siamo": rimando al sito del Gorgo Lab per saperne di più su Martelab, al posto del
  marcatore.
- `bozza: false` in `src/data/site.yaml`: niente avviso "Informazioni provvisorie" e niente
  `noindex`.
- Restano i segnaposto concordati con gli organizzatori: testo completo di "Come l'abbiamo
  costruito" (con i suoi marcatori, come la pagina storica: il testo pubblicato è corretto e
  generico) e prenotazione per il 9 gennaio (il sito dice che le iscrizioni apriranno più
  avanti). Il link a www.gorgolab.it in "Chi siamo" è scritto nel Markdown: compromesso
  accettato, i testi Markdown non possono leggere il file dati.
- Smoke test: l'avviso "Informazioni provvisorie" deve essere coerente con `bozza`.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `contenuti-pagine`: la home spiega cosa succede allo zootropio dopo il laboratorio (biblioteca)
  invece di cosa i bambini portano a casa (lo zootropio resta in biblioteca, non c'è un oggetto
  da portare a casa).
- `deploy-sito`: controllo dell'avviso di bozza nello smoke test.

## Impact

- Modificati: `src/content/pages/home.md`, `src/content/pages/chi-siamo.md`,
  `src/data/site.yaml`, `scripts/smoke-test.mjs`.
