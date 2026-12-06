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

interface SessioneIscrizione {
  data: string;
  turni?: readonly { inizio: string; fine: string }[] | undefined;
  orario?: string | undefined;
}

/**
 * Link `mailto:` per iscriversi: oggetto e traccia del messaggio già compilati (RFC 6068).
 * Se c'è più di un turno tra le date aperte, la traccia chiede quale si sceglie.
 */
export function mailtoIscrizione(
  email: string,
  oggetto: string,
  sessioni: readonly SessioneIscrizione[],
): string {
  // Con una sola data aperta basta l'orario; con più date si indica anche il giorno.
  const conData = sessioni.length > 1;
  const opzioni = sessioni.flatMap((s) => {
    const prefisso = conData ? `${formatDataEstesa(s.data)}, ` : '';
    return s.turni?.length
      ? s.turni.map((t) => `${prefisso}${t.inizio}–${t.fine}`)
      : [`${prefisso}${s.orario ?? ''}`];
  });
  const righe = ['Nome del bambino: ', 'Età: ', 'Telefono: '];
  if (opzioni.length > 1) righe.push(`Turno scelto (${opzioni.join(' oppure ')}): `);
  const query = `subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(righe.join('\r\n'))}`;
  return `mailto:${email}?${query}`;
}

/** Numero di telefono per l'href `tel:` (senza spazi). */
export function telHref(telefono: string): string {
  return `tel:${telefono.replace(/\s+/g, '')}`;
}
