## Context

Gli organizzatori hanno risposto a un questionario sui dati del sito. Le risposte cambiano
alcuni valori (`site.yaml`), alcuni testi e due punti del modello: il ruolo di Ca' Busca
(sede, non partner) e i posti per turno.

## Goals / Non-Goals

**Goals:** sostituire i mock e chiudere i `DA VERIFICARE` risolti; modello dati coerente con i
ruoli reali degli enti.

**Non-Goals:** testi lunghi di storia e costruzione, rimozione della bozza (`bozza: true`
resta finché mancano scaletta, liberatoria foto e prenotazione per gennaio).

## Decisions

### 1. `partner` → `ospitanti`
Ca' Busca è il centro culturale che ospita l'evento. Invece di cambiare solo l'etichetta del
footer (lasciando un campo `partner` con un significato diverso dal nome) si rinomina il campo
in `ospitanti`, con la riga "Ospitato da". Zod ignora le chiavi sconosciute per default, quindi
un vecchio `partner` rimasto nel file passerebbe inosservato: l'oggetto radice di `site` diventa
`strict()`, così una chiave non prevista (refusi compresi) blocca la build. Nella fascia loghi, gli ospitanti restano accanto agli organizzatori.

### 2. `evento.posti` facoltativo
Testo libero (es. "Massimo 20 bambini per turno: i due turni sono la stessa esperienza"),
mostrato come voce "Posti" nel `<dl>` del riquadro, tra "Costo" e "Prenotazione".

### 3. Indirizzo
Entrambe le sessioni hanno indirizzo "Vicolo Ca' Busca 5, Gorgonzola". Lab 4 diventa
"Lab 4 – nuovi spazi di Ca' Busca". Il comune è dedotto (Ca' Busca è a Gorgonzola, come il resto
del progetto).

### 4. Prenotazione
Testo: "Per il 19 dicembre scrivi a {email} indicando nome ed età del bambino, un numero di
telefono e il turno scelto. Per il 9 gennaio le modalità di prenotazione saranno comunicate a
breve." Non esiste un modulo, quindi niente `url`. `{email}` è un segnaposto che `EventInfo`
sostituisce con `contatti.email` come link `mailto:`: l'indirizzo resta scritto in un solo
punto del file dati. La modalità per il 9 gennaio non è stata indicata: il testo lo dice ai
genitori e `site.yaml` ha un commento `# DA VERIFICARE`.

### 5. Contatti
Email `info@martelab.it`; telefono rimosso (il campo è facoltativo). Social e siti: Instagram
di Visioni d'Arte, sito di Visioni d'Arte, sito del Gorgo Lab. Martelab ha `url`
`https://www.gorgolab.it`. I due siti compaiono sia come link degli organizzatori sia nei
contatti: è voluto, sono i link indicati dagli organizzatori per i contatti.

### 6. Testi
Solo fatti forniti; dove una risposta manca resta il marcatore. La frase sullo zootropio
"grande" in home diventa neutra (il diametro è di circa 30 cm). Il tema merenda e il consiglio
sui vestiti spariscono. La foto: "le scattiamo noi"; liberatoria non indicata → marcatore.

### 7. Velocità della rotazione
`--motion-zootropio-rotation: 0.55s` (2× rispetto agli 1,1 s originali). La striscia interna
deriva dalla rotazione (`× 9`) e accelera nella stessa misura, con loop continuo. La renna resta
0,4 s per ciclo (1,5×): più veloce le pose non si distinguono.

## Risks / Trade-offs

- [`strict()` su `site` rifiuta anche chiavi aggiunte in futuro senza aggiornare lo schema] →
  è voluto: il file dati è l'unica fonte, uno schema che lo descrive tutto evita refusi
  silenziosi.
- [Comune "Gorgonzola" nell'indirizzo dedotto] → da confermare insieme agli altri punti aperti.
