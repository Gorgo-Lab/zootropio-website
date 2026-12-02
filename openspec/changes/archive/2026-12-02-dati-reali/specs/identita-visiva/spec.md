## MODIFIED Requirements

### Requirement: Loghi segnaposto
Il footer SHALL mostrare una fascia di loghi per organizzatori, ospitanti e contributo, letti
dal file dati. Un ente con il campo `logo` SHALL essere mostrato con il suo logo ufficiale
(immagine con `alt` uguale al nome dell'ente), nello spazio occupato dal segnaposto (forma e
nome) e senza deformazioni.
Un ente senza `logo` SHALL essere mostrato con un segnaposto neutro (forma geometrica e nome
dell'ente) che MUST NOT imitare il marchio reale.

#### Scenario: Fascia loghi
- **WHEN** si apre una qualsiasi pagina
- **THEN** il footer mostra un logo o un segnaposto per ciascun ente di organizzatori,
  ospitanti e contributo

#### Scenario: Logo ufficiale
- **WHEN** l'ente "Martelab Gorgonzola" ha `logo: /loghi/martelab.webp`
- **THEN** il footer mostra `<img src="/loghi/martelab.webp" alt="Martelab Gorgonzola">` al posto
  del segnaposto

#### Scenario: Ente senza logo
- **WHEN** un ente non ha `logo`
- **THEN** il footer mostra il segnaposto con le iniziali e il nome
