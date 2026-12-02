## ADDED Requirements

### Requirement: Logo degli enti
Organizzatori, partner ed enti di contributo SHALL poter avere un campo facoltativo `logo`: il
percorso di un file in `public/loghi/` (formati `svg`, `webp`, `png`). La build MUST fallire,
indicando il campo, se il percorso non inizia con `/loghi/`, ha un'estensione diversa o il file
non esiste.

#### Scenario: File mancante
- **WHEN** un ente ha `logo: /loghi/inesistente.webp`
- **THEN** `npm run build` fallisce indicando il campo `logo` dell'ente

#### Scenario: Percorso non valido
- **WHEN** un ente ha `logo: https://esempio.org/logo.png`
- **THEN** `npm run build` fallisce indicando il campo `logo` dell'ente
