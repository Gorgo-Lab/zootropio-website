import { getEntry } from 'astro:content';

/** Dati del sito da `src/data/site.yaml`, già validati dallo schema. */
export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) {
    throw new Error('src/data/site.yaml: manca la chiave radice "site:"');
  }
  return entry.data;
}

export type SiteData = Awaited<ReturnType<typeof getSite>>;

/** Normalizza un percorso con lo slash finale, per confrontarlo con le voci di menu. */
export function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}
