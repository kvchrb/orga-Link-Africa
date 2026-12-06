import type { DateKey } from '../types';

const JOURS = [
  'dimanche',
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
];
const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

/** Fin de l'horizon : 31 décembre 2027. */
export const HORIZON = new Date(2027, 11, 31);

const pad = (n: number) => String(n).padStart(2, '0');

/** Clé "YYYY-MM-DD" en heure locale (jamais UTC). */
export function dateKey(d: Date): DateKey {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey(): DateKey {
  return dateKey(new Date());
}

/** Transforme une clé "YYYY-MM-DD" en Date locale (midi, pour éviter les DST). */
export function parseKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

/** "samedi 6 décembre 2026" */
export function formatFullDate(d: Date): string {
  return `${JOURS[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
}

/** "6 déc." court */
export function formatShort(d: Date): string {
  return `${d.getDate()} ${MOIS[d.getMonth()].slice(0, 3)}.`;
}

/** Nombre de jours (>= 0) restants avant la fin de 2027. */
export function daysUntilHorizon(from = new Date()): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(
    HORIZON.getFullYear(),
    HORIZON.getMonth(),
    HORIZON.getDate(),
  );
  const diff = Math.round((b.getTime() - a.getTime()) / 86_400_000);
  return Math.max(0, diff);
}

/** Minutes écoulées depuis minuit pour une heure "HH:MM". */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** Minutes écoulées depuis minuit maintenant. */
export function nowMinutes(d = new Date()): number {
  return d.getHours() * 60 + d.getMinutes();
}

/** Toutes les clés de jours du mois (année, mois 0-indexé). */
export function daysOfMonth(year: number, month: number): DateKey[] {
  const last = new Date(year, month + 1, 0).getDate();
  const keys: DateKey[] = [];
  for (let day = 1; day <= last; day++) {
    keys.push(dateKey(new Date(year, month, day)));
  }
  return keys;
}

/** getDay() mais lundi = 0 … dimanche = 6 (pour la grille calendrier). */
export function mondayFirstIndex(d: Date): number {
  return (d.getDay() + 6) % 7;
}
