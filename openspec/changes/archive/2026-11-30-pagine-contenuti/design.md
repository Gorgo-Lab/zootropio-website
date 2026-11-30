## Context

Struttura e caricamento delle pagine esistono già (spec `pagine-contenuto`). Mancano i testi.
Fonti disponibili: il sito di Visioni d'Arte ETS, letto il 30/11/2026; gorgolab.it rifiuta le
richieste automatiche (HTTP 403) e una ricerca web non trova informazioni su Gorgo Lab. I testi
saranno sostituiti con quelli definitivi dopo l'ultima change.

## Goals / Non-Goals

**Goals:** testi completi, utili ai genitori, facili da sostituire; nessun fatto inventato
presentato come vero.

**Non-Goals:** immagini, nuovi componenti, nuovi campi dati (es. FAQ strutturate).

## Decisions

### 1. Solo Markdown puro, niente componenti nei testi
Restiamo su `.md` (non MDX), coerenti con lo stack senza integrazioni. FAQ e "cosa portare"
sono sezioni `##`/`###` con liste: chi modifica i testi non ha nulla da imparare. Alternativa
scartata: `<details>` per le FAQ. Funziona in Markdown come HTML grezzo, ma rende i file meno
leggibili per chi non sviluppa.

### 2. Marcatore `<!-- DA VERIFICARE: … -->` e rimozione dei commenti dall'output
Il commento HTML si trova con `grep`, si scrive anche in linea con il testo ed è familiare.
Astro 7 però **copia i commenti HTML del Markdown nell'HTML generato** (verificato in
preflight). Astro 7 usa come processore Markdown di default **Sätteri**: i classici
`markdown.rehypePlugins` richiederebbero di installare `@astrojs/markdown-remark` e di tornare
al processore unified. Si usa invece l'API plugin di Sätteri: `src/lib/strip-comments.mjs`
è un plugin hast con i visitor `comment` (rimozione) e `raw` (Sätteri tiene l'HTML del
Markdown come nodi `raw` opachi: si toglie la parte `<!-- … -->` e si elimina il nodo se resta
vuoto). È registrato con `markdown.processor: satteri({ hastPlugins: [stripComments] })`.

`@astrojs/markdown-satteri` è già una dipendenza di `astro`. Viene dichiarato in
`package.json` con lo stesso range (`^0.4.10`) perché `astro.config.mjs` lo importa
direttamente: affidarsi all'hoisting di npm sarebbe fragile. Non si aggiunge codice nuovo
all'albero delle dipendenze. Verificato che, senza commenti nei testi, l'output è identico a
quello del processore di default (stesse feature, per esempio la punteggiatura tipografica).

Alternative scartate:
- `[//]: # "DA VERIFICARE"` (link reference vuoto): zero codice, ma è poco leggibile e
  funziona solo su una riga a sé, non in linea.
- Campo `verificato` nel frontmatter: funziona solo a livello di pagina ed è troppo
  grossolano.
- Plugin rehype con `@astrojs/markdown-remark`: una dipendenza nuova e il ritorno al
  processore unified, più lento, solo per togliere i commenti.

### 3. Dati verificati in `site.yaml`
Per Visioni d'Arte ETS si usano la sua descrizione ("Promuoviamo arti, mestieri e cinema") e
l'Instagram pubblico `https://www.instagram.com/visionidarte.ets/`. Email e telefono
dell'associazione non diventano il contatto del sito: chi gestisce le prenotazioni non è
noto, quindi `contatti` resta mock. Il social mock Instagram generico viene sostituito.

### 4. Stili per il contenuto Markdown
In `global.css` si aggiungono regole per `main` (padding verticale, prima assente; liste con
spaziatura, `blockquote`, `h2` e `h3` di sezione, `hr`), usando solo token. Niente classi nei
Markdown.

## Risks / Trade-offs

- [Testi su Gorgo Lab e sulla costruzione inventati in parte] → marcatori `DA VERIFICARE` e
  descrizione generica, senza indirizzo, attrezzature specifiche o nomi propri.
- [Date storiche contestate (es. precursori dello zootropio, "primo" spettacolo di cinema)] →
  solo date consolidate (Plateau 1832, Horner 1834, Reynaud 1877 e Teatro ottico 1892,
  Muybridge 1878, Lumière 1895) e niente primati contestabili.
- [Il plugin dipende dalla forma dei nodi di Sätteri, versione pre-1.0] → verificati commenti
  in linea, di blocco, misti a HTML e multilinea con righe vuote; un controllo automatico su
  `dist/` (nessun `DA VERIFICARE`) arriverà con la change di deploy/CI.
