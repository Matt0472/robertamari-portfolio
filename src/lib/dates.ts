/*
 * Dates in Rome's time zone. Free of DOM and content, so the build and the browser
 * (the events section, which re-sorts events after the build) share them.
 */
const timeZone = 'Europe/Rome';

const longFormat = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone });
const dayFormat = new Intl.DateTimeFormat('it-IT', { day: 'numeric', timeZone });
const monthFormat = new Intl.DateTimeFormat('it-IT', { month: 'short', timeZone });
const isoFormat = new Intl.DateTimeFormat('sv-SE', { timeZone });

/** "21 novembre 2026" */
export function longDate(date: Date): string {
  return longFormat.format(date);
}

/** "21" and "nov", for a calendar leaf. */
export function dateLeaf(date: Date): { day: string; month: string } {
  return { day: dayFormat.format(date), month: monthFormat.format(date).replace('.', '') };
}

/** YYYY-MM-DD: comparable as a string, and valid in <time datetime>. */
export function isoDate(date: Date): string {
  return isoFormat.format(date);
}

const offsetFormat = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' });

/**
 * "2026-12-16T17:00:00+01:00" for a day and an "HH:MM" time in Rome, with the offset of that day
 * (summer time included); the day alone when the time is missing or not a time.
 */
export function isoDateTime(date: Date, time = ''): string {
  const day = isoDate(date);
  const match = time.trim().match(/^(\d{1,2})[:.](\d{2})$/);
  if (!match) return day;
  const local = `${day}T${match[1].padStart(2, '0')}:${match[2]}:00`;
  const offset =
    offsetFormat
      .formatToParts(new Date(`${local}Z`))
      .find((part) => part.type === 'timeZoneName')
      ?.value.replace('GMT', '') || '+00:00';
  return `${local}${offset}`;
}
