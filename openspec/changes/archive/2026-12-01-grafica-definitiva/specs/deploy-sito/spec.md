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
- `SITE_URL` è impostata e una pagina diversa da `404.html` non ha il canonical con
  quell'origine, oppure non è impostata e una pagina ha il canonical; `404.html` MUST NOT
  avere il canonical;
- il `noindex` di una pagina diversa da `404.html` non corrisponde al flag `bozza` di
  `src/data/site.yaml`; `404.html` MUST avere sempre il `noindex`;
- una data di `evento.sessioni` in `src/data/site.yaml` non compare in `index.html` come
  `<time datetime="AAAA-MM-GG">`.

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
- **WHEN** `dist/404.html` ha un canonical o non ha il `noindex`
- **THEN** `npm run test:dist` fallisce indicando il problema
