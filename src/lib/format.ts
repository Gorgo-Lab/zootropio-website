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

/** Turni → "14:00–15:30 e 15:45–17:15" (virgole tra i turni, "e" prima dell'ultimo). */
export function formatTurni(turni: readonly { inizio: string; fine: string }[]): string {
  const parti = turni.map((t) => `${t.inizio}–${t.fine}`);
  const ultimo = parti.pop();
  return parti.length > 0 ? `${parti.join(', ')} e ${ultimo}` : (ultimo ?? '');
}

/** Numero di telefono per l'href `tel:` (senza spazi). */
export function telHref(telefono: string): string {
  return `tel:${telefono.replace(/\s+/g, '')}`;
}
