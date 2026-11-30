const dataLunga = new Intl.DateTimeFormat('it-IT', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * "2026-12-19" → "sabato 19 dicembre 2026".
 * Usa UTC sia nel parsing sia nella formattazione: il giorno non dipende dal fuso della build.
 */
export function formatDataEstesa(isoDate: string): string {
  return dataLunga.format(new Date(`${isoDate}T00:00:00Z`));
}

/** "15:00", "18:00" → "dalle 15:00 alle 18:00". */
export function formatOrario(inizio: string, fine: string): string {
  return `dalle ${inizio} alle ${fine}`;
}

/** Numero di telefono per l'href `tel:` (senza spazi). */
export function telHref(telefono: string): string {
  return `tel:${telefono.replace(/\s+/g, '')}`;
}
