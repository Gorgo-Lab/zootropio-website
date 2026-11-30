// Smoke test della build statica: controlla dist/ senza dipendenze esterne.
// Uso: npm run build && npm run test:dist   (rispetta SITE_URL se impostata)
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = 'dist';
const PAGINE_ATTESE = [
  'index.html',
  'come-lo-abbiamo-costruito/index.html',
  'storia/index.html',
  'chi-siamo/index.html',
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

const siteYaml = await readFile('src/data/site.yaml', 'utf8');
const bozzaMatch = siteYaml.match(/^\s*bozza:\s*(true|false)\b/m);
if (!bozzaMatch) problemi.push('src/data/site.yaml: flag "bozza" non trovato');
const bozza = bozzaMatch?.[1] === 'true';

const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined;

// Tag che caricano risorse e attributo da controllare.
const RISORSA = /<(script|link|img|iframe|source|video|audio)\b[^>]*?\s(src|href|srcset|poster)="([^"]*)"[^>]*>/gi;
const ESTERNO = /^(https?:)?\/\//i;

for (const file of files) {
  const nome = relative(DIST, file);
  const html = await readFile(file, 'utf8');

  if (html.includes('DA VERIFICARE')) problemi.push(`${nome}: contiene "DA VERIFICARE"`);

  for (const [tag, nomeTag, , valore] of html.matchAll(RISORSA)) {
    const isCanonical = nomeTag.toLowerCase() === 'link' && /\brel="canonical"/i.test(tag);
    const urls = valore.split(',').map((v) => v.trim().split(/\s+/)[0] ?? '');
    for (const url of urls) {
      if (ESTERNO.test(url) && !isCanonical) {
        problemi.push(`${nome}: risorsa esterna <${nomeTag.toLowerCase()}> ${url}`);
      }
    }
  }

  const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]*)"/i)?.[1];
  if (siteUrl) {
    if (!canonical) {
      problemi.push(`${nome}: canonical mancante (SITE_URL=${siteUrl.origin})`);
    } else if (new URL(canonical).origin !== siteUrl.origin) {
      problemi.push(`${nome}: canonical ${canonical} non è su ${siteUrl.origin}`);
    }
  } else if (canonical) {
    problemi.push(`${nome}: canonical presente senza SITE_URL`);
  }

  const noindex = /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html);
  if (bozzaMatch && noindex !== bozza) {
    problemi.push(`${nome}: noindex ${noindex ? 'presente' : 'assente'} con bozza: ${bozza}`);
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
