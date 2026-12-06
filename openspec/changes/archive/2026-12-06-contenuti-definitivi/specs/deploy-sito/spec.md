## MODIFIED Requirements

### Requirement: Smoke test della build
Il comando `npm run test:dist` SHALL verificare il contenuto di `dist/` senza dipendenze
esterne e MUST terminare con codice diverso da zero, elencando i problemi, se:
- manca una delle pagine `index.html`, `come-lo-abbiamo-costruito/index.html`,
  `storia/index.html`, `chi-siamo/index.html`, `404.html`;
- un file HTML contiene `DA VERIFICARE`;
- un elemento `<script>`, `<link>`, `<img>`, `<iframe>`, `<source>`, `<video>` o `<audio>`
  carica una risorsa da `http(s)://` o `//` in uno qualsiasi degli attributi `src`, `href`,
  `srcset`, `poster`, tranne `<link rel="canonical">`;
- un `<img>` non ha l'attributo `alt`, oppure il suo `src` locale non corrisponde a un file in
  `dist/`;
- `SITE_URL` è impostata e una pagina diversa da `404.html` non ha il canonical con
  quell'origine, oppure non è impostata e una pagina ha il canonical; `404.html` MUST NOT
  avere il canonical;
- il `noindex` di una pagina diversa da `404.html` non corrisponde al flag `bozza` di
  `src/data/site.yaml`; `404.html` MUST avere sempre il `noindex` e un link alla home;
- l'avviso "Informazioni provvisorie" compare in una pagina con `bozza: false`, o manca con
  `bozza: true`;
- una data di `evento.sessioni` in `src/data/site.yaml` non compare in `index.html` come
  `<time datetime="AAAA-MM-GG">`;
- `index.html` non contiene, nella label dell'illustrazione dello zootropio, la checkbox di
  pausa `.zootropio-pausa` con il nome accessibile "Ferma l'animazione dello zootropio";
- `src/data/site.yaml` ha `posti` e `index.html` non mostra la voce "Posti", oppure ha
  `ospitanti` non vuoto e il footer non mostra "Ospitato da";
- `index.html` contiene il segnaposto `{email}` non sostituito;
- almeno una sessione ha `iscrizioni_aperte: true` e `index.html` non contiene il pulsante di
  iscrizione (`popovertarget` verso il dialog), il dialog (`popover` con `role="dialog"`) o il
  link "Scrivi l'email" (`mailto:` all'email della sezione `contatti`).

#### Scenario: Build corretta
- **WHEN** si esegue `npm run build && npm run test:dist` sul codice corrente
- **THEN** il comando termina con codice 0

#### Scenario: Nota interna pubblicata
- **WHEN** un file HTML in `dist/` contiene `DA VERIFICARE`
- **THEN** `npm run test:dist` fallisce indicando il file

#### Scenario: Risorsa esterna
- **WHEN** una pagina contiene `<img src="https://esempio.org/a.png">`
- **THEN** `npm run test:dist` fallisce indicando il file e l'URL

#### Scenario: Sessione mancante in home
- **WHEN** `src/data/site.yaml` ha una sessione del 2027-01-09 e `index.html` non contiene
  `datetime="2027-01-09"`
- **THEN** `npm run test:dist` fallisce indicando la sessione mancante

#### Scenario: Pagina 404
- **WHEN** `dist/404.html` ha un canonical, non ha il `noindex` o non ha un link a `/`
- **THEN** `npm run test:dist` fallisce indicando il problema

#### Scenario: Immagine rotta o senza alt
- **WHEN** una pagina contiene `<img src="/loghi/ca-busca.svg">` e il file non è in `dist/`, o
  un `<img>` non ha `alt`
- **THEN** `npm run test:dist` fallisce indicando la pagina e l'immagine

#### Scenario: Pausa dello zootropio mancante
- **WHEN** `index.html` non contiene la checkbox `.zootropio-pausa` nella label
  dell'illustrazione
- **THEN** `npm run test:dist` fallisce indicando il controllo di pausa mancante

#### Scenario: Dialog di iscrizione mancante
- **WHEN** `index.html` non contiene il pulsante di iscrizione, il dialog o il link `mailto:`
- **THEN** `npm run test:dist` fallisce indicando l'elemento mancante

#### Scenario: Avviso di bozza incoerente
- **WHEN** `bozza` vale `false` e una pagina contiene "Informazioni provvisorie"
- **THEN** `npm run test:dist` fallisce indicando la pagina

#### Scenario: Voci facoltative mancanti
- **WHEN** `src/data/site.yaml` ha `posti` o `ospitanti` e `index.html` non mostra "Posti" o
  "Ospitato da"
- **THEN** `npm run test:dist` fallisce indicando la voce mancante

