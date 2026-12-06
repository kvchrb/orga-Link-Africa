// ─────────────────────────────────────────────────────────────
// Emploi du temps type — ÉDITABLE
// Modifie librement les horaires, libellés et blocs ci-dessous.
// Le module « Aujourd'hui » met en évidence le bloc en cours
// selon l'heure réelle.
// ─────────────────────────────────────────────────────────────

export type BlockTag =
  | 'reveil'
  | 'sport'
  | 'anglais'
  | 'planif'
  | 'travail'
  | 'pause'
  | 'business'
  | 'bilan'
  | 'dodo'
  | 'repos'
  | 'contenu'
  | 'projet';

export interface ScheduleBlock {
  /** Heure de début "HH:MM" (24h). */
  start: string;
  /** Heure de fin "HH:MM", optionnelle. */
  end?: string;
  label: string;
  tag: BlockTag;
}

/** Jours de la semaine, 0 = dimanche … 6 = samedi (comme Date.getDay()). */
export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

// Tronc commun Lundi → Vendredi.
// Le bloc business (19:30–21:30) est injecté selon le jour (voir plus bas).
const weekdayBase: ScheduleBlock[] = [
  { start: '05:30', end: '06:15', label: 'Réveil + sport', tag: 'sport' },
  { start: '06:15', end: '06:45', label: 'Anglais (30 min)', tag: 'anglais' },
  { start: '06:45', end: '08:00', label: 'Planif du jour', tag: 'planif' },
  { start: '08:00', end: '18:00', label: 'Boulot', tag: 'travail' },
  { start: '12:30', end: '13:00', label: 'Pause — 1 story', tag: 'pause' },
  // ⬇️ bloc business injecté ici selon le jour
  { start: '21:30', end: '22:30', label: 'Bilan + lecture', tag: 'bilan' },
  { start: '22:30', label: 'Dodo', tag: 'dodo' },
];

/** Thème du bloc business 19:30–21:30 selon le jour (1 = lundi … 5 = vendredi). */
const businessByWeekday: Record<number, string> = {
  1: 'The Circle',
  2: 'Freelance',
  3: 'Bot WhatsApp / Agents IA',
  4: 'Billard',
  5: 'Montage contenu',
};

const saturday: ScheduleBlock[] = [
  { start: '09:00', end: '11:00', label: 'Basket', tag: 'sport' },
  { start: '14:00', end: '18:00', label: 'Production The Circle', tag: 'contenu' },
  { start: '20:00', label: 'Soirée libre', tag: 'repos' },
];

const sunday: ScheduleBlock[] = [
  { start: '09:00', end: '12:00', label: 'Repos', tag: 'repos' },
  { start: '12:00', end: '15:00', label: 'Projet étranger', tag: 'projet' },
  { start: '15:00', end: '18:00', label: 'Tournage de contenu', tag: 'contenu' },
  { start: '19:00', label: 'Bilan de la semaine + planif S+1', tag: 'bilan' },
];

function buildWeekday(weekday: number): ScheduleBlock[] {
  const businessLabel = businessByWeekday[weekday] ?? 'Bloc business';
  const businessBlock: ScheduleBlock = {
    start: '19:30',
    end: '21:30',
    label: `Bloc business — ${businessLabel}`,
    tag: 'business',
  };
  // Insère le bloc business juste avant le bilan, puis trie par heure de début.
  return [...weekdayBase, businessBlock].sort((a, b) =>
    a.start.localeCompare(b.start),
  );
}

/** Retourne le programme type pour une date donnée. */
export function getScheduleForDate(date: Date): ScheduleBlock[] {
  const day = date.getDay(); // 0 = dim, 6 = sam
  if (day === 0) return sunday;
  if (day === 6) return saturday;
  return buildWeekday(day);
}

/** Libellés courts des tags (pour les badges de couleur). */
export const TAG_LABEL: Record<BlockTag, string> = {
  reveil: 'Réveil',
  sport: 'Sport',
  anglais: 'Anglais',
  planif: 'Planif',
  travail: 'Boulot',
  pause: 'Pause',
  business: 'Business',
  bilan: 'Bilan',
  dodo: 'Dodo',
  repos: 'Repos',
  contenu: 'Contenu',
  projet: 'Projet',
};
