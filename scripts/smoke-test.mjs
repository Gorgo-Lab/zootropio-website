// Smoke test della build statica: controlla dist/ senza dipendenze esterne.
// Uso: npm run build && npm run test:dist   (rispetta SITE_URL se impostata)
import { access, readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = 'dist';
const PAGINE_ATTESE = [
  'index.html',
  'come-lo-abbiamo-costruito/index.html',
  'storia/index.html',
  'chi-siamo/index.html',
  '404.html',
];

const problemi = [];

/** Elenca ricorsivamente i file .html sotto `dir`. */
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) return htmlFiles(p);
      return e.name.endsWith('.html') ? [p] : [];
    }),
  );
  return files.flat();
}

let files;
try {
  files = await htmlFiles(DIST);
} catch {
  console.error(`✗ ${DIST}/ non esiste: eseguire prima npm run build`);
  process.exit(1);
}
const presenti = new Set(files.map((f) => relative(DIST, f)));

for (const pagina of PAGINE_ATTESE) {
  if (!presenti.has(pagina)) problemi.push(`pagina mancante: ${pagina}`);
}

// Il font dei titoli è servito dal sito (nessuna richiesta a domini esterni).
const FONT = 'fonts/fredoka-latin-wght.woff2';
await access(join(DIST, FONT)).catch(() => problemi.push(`file mancante: ${FONT}`));

const siteYaml = await readFile('src/data/site.yaml', 'utf8');
const bozzaMatch = siteYaml.match(/^\s*bozza:\s*(true|false)\b/m);
if (!bozzaMatch) problemi.push('src/data/site.yaml: flag "bozza" non trovato');
const bozza = bozzaMatch?.[1] === 'true';

// Ogni sessione del file dati deve comparire in home come <time datetime="AAAA-MM-GG">.
const dateSessioni = [...siteYaml.matchAll(/^\s*-\s*data:\s*"?(\d{4}-\d{2}-\d{2})"?/gm)].map((m) => m[1]);
if (dateSessioni.length === 0) problemi.push('src/data/site.yaml: nessuna sessione trovata');
if (presenti.has('index.html')) {
  const home = await readFile(join(DIST, 'index.html'), 'utf8');
  for (const data of dateSessioni) {
    if (!home.includes(`datetime="${data}"`)) problemi.push(`index.html: manca la sessione del ${data}`);
  }
  // Voci facoltative mostrate solo se presenti nei dati.
  if (/^\s*posti:/m.test(siteYaml) && !/<dt[^>]*>Posti<\/dt>/.test(home)) {
    problemi.push('index.html: manca la voce "Posti" del riquadro');
  }
  if (/^\s*ospitanti:\s*\n\s*-/m.test(siteYaml) && !home.includes('Ospitato da')) {
    problemi.push('index.html: manca "Ospitato da" nel footer');
  }
  if (home.includes('{email}')) problemi.push('index.html: segnaposto {email} non sostituito');
  // Iscrizione (solo se almeno una data ha le iscrizioni aperte): pulsante che apre il dialog
  // (Popover API), dialog con ruolo e link "Scrivi l'email" all'email della sezione contatti.
  if (/^\s*iscrizioni_aperte:\s*true\b/m.test(siteYaml)) {
    const email = siteYaml.match(/^\s*contatti:\s*\n\s*email:\s*"?([^\s"#]+)/m)?.[1];
    const apre = [...home.matchAll(/<button[^>]*popovertarget="iscrizione"[^>]*>/g)].some(
      ([tag]) => !tag.includes('popovertargetaction="hide"'),
    );
    const tagDialog = home.match(/<div id="iscrizione"[^>]*>/)?.[0] ?? '';
    if (!apre) problemi.push('index.html: manca il pulsante di iscrizione');
    if (!tagDialog.includes('popover="auto"') || !tagDialog.includes('role="dialog"')) {
      problemi.push('index.html: manca il dialog di iscrizione');
    }
    if (!email || !home.includes(`class="iscrizione__email" href="mailto:${email}?`)) {
      problemi.push(`index.html: manca il link "Scrivi l'email" a ${email ?? '(email dei contatti non trovata)'}`);
    }
  }
  // Pausa dello zootropio (WCAG 2.2.2): checkbox nella label dell'illustrazione, con nome accessibile.
  const pausa = home.match(/<label class="zootropio-box"[^>]*>([\s\S]*?)<\/label>/)?.[1] ?? '';
  if (!/<input class="zootropio-pausa[^"]*"[^>]*type="checkbox"/.test(pausa)) {
    problemi.push('index.html: manca il controllo di pausa dello zootropio');
  }
  if (!pausa.includes("Ferma l&#39;animazione dello zootropio") && !pausa.includes("Ferma l'animazione dello zootropio")) {
    problemi.push('index.html: manca il nome accessibile del controllo di pausa');
  }
}

const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

// Tag che caricano risorse e attributi che possono contenere URL.
const TAG_RISORSA = /<(script|link|img|iframe|source|video|audio|meta)\b([^>]*)>/gi;
const ATTRIBUTO = /([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
const ATTR_URL = ['src', 'href', 'srcset', 'poster'];
const ESTERNO = /^(https?:)?\/\//i;

/** Attributi di un tag come mappa nome → valore, indipendente dall'ordine. */
function attributi(testo) {
  const mappa = new Map();
  for (const [, nome, v1, v2, v3] of testo.matchAll(ATTRIBUTO)) {
    mappa.set(nome.toLowerCase(), v1 ?? v2 ?? v3 ?? '');
  }
  return mappa;
}

for (const file of files) {
  const nome = relative(DIST, file);
  const html = await readFile(file, 'utf8');

  if (html.includes('DA VERIFICARE')) problemi.push(`${nome}: contiene "DA VERIFICARE"`);

  let canonical;
  let noindex = false;
  for (const [, nomeTag, testoAttr] of html.matchAll(TAG_RISORSA)) {
    const tag = nomeTag.toLowerCase();
    const attr = attributi(testoAttr);
    if (tag === 'meta') {
      // I meta non caricano risorse: servono solo per il controllo di noindex.
      if (attr.get('name') === 'robots' && /noindex/i.test(attr.get('content') ?? '')) noindex = true;
      continue;
    }
    if (tag === 'link' && attr.get('rel') === 'canonical') {
      canonical = attr.get('href');
      continue;
    }
    // Immagini: attributo alt obbligatorio (anche vuoto se decorativa) e file locale presente.
    if (tag === 'img') {
      const src = attr.get('src') ?? '';
      if (!attr.has('alt')) problemi.push(`${nome}: <img> senza alt: ${src}`);
      if (src.startsWith('/') && !src.startsWith('//')) {
        await access(join(DIST, src)).catch(() => problemi.push(`${nome}: immagine mancante: ${src}`));
      }
    }
    for (const nomeAttr of ATTR_URL) {
      const valore = attr.get(nomeAttr);
      if (!valore) continue;
      const urls = nomeAttr === 'srcset' ? valore.split(',').map((v) => v.trim().split(/\s+/)[0] ?? '') : [valore];
      for (const url of urls) {
        if (ESTERNO.test(url)) problemi.push(`${nome}: risorsa esterna <${tag} ${nomeAttr}> ${url}`);
      }
    }
  }

  // La pagina 404 non va mai indicizzata: niente canonical e sempre noindex.
  if (nome === '404.html') {
    if (canonical) problemi.push(`${nome}: non deve avere il canonical`);
    if (!noindex) problemi.push(`${nome}: deve avere il noindex`);
    if (!html.includes('href="/"')) problemi.push(`${nome}: manca il link alla home`);
    continue;
  }

  if (siteUrl) {
    let origineCanonical;
    try {
      origineCanonical = canonical ? new URL(canonical).origin : undefined;
    } catch {
      problemi.push(`${nome}: canonical non valido: ${canonical}`);
    }
    if (!canonical) {
      problemi.push(`${nome}: canonical mancante (SITE_URL=${siteUrl.origin})`);
    } else if (origineCanonical && origineCanonical !== siteUrl.origin) {
      problemi.push(`${nome}: canonical ${canonical} non è su ${siteUrl.origin}`);
    }
  } else if (canonical) {
    problemi.push(`${nome}: canonical presente senza SITE_URL`);
  }

  if (bozzaMatch && noindex !== bozza) {
    problemi.push(`${nome}: noindex ${noindex ? 'presente' : 'assente'} con bozza: ${bozza}`);
  }
  // L'avviso "Informazioni provvisorie" compare se e solo se il sito è in bozza.
  const avviso = html.includes('Informazioni provvisorie');
  if (bozzaMatch && avviso !== bozza) {
    problemi.push(`${nome}: avviso "Informazioni provvisorie" ${avviso ? 'presente' : 'assente'} con bozza: ${bozza}`);
  }
}

if (problemi.length > 0) {
  console.error(`✗ Smoke test fallito (${problemi.length} problemi):`);
  for (const p of problemi) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `✓ Smoke test superato: ${files.length} pagine, bozza: ${bozza}, SITE_URL: ${siteUrl?.origin ?? '(non impostata)'}`,
);
