import type {
  BudgetState,
  GoalsState,
  Habit,
  HabitLog,
  Transaction,
} from '../types';
import { dateKey, parseKey, todayKey } from './date';

// ── Habitudes ────────────────────────────────────────────────

/** Nombre d'habitudes cochées un jour donné. */
export function completedCount(
  log: HabitLog,
  date: string,
  habits: Habit[],
): number {
  const day = log[date];
  if (!day) return 0;
  return habits.reduce((n, h) => n + (day[h.id] ? 1 : 0), 0);
}

/** Taux de complétion (0..1) d'un jour. */
export function dayRate(log: HabitLog, date: string, habits: Habit[]): number {
  if (habits.length === 0) return 0;
  return completedCount(log, date, habits) / habits.length;
}

function addDaysKey(key: string, delta: number): string {
  const d = parseKey(key);
  d.setDate(d.getDate() + delta);
  return dateKey(d);
}

/** Série en cours + meilleure série pour une habitude. */
export function habitStreak(
  log: HabitLog,
  habitId: string,
): { current: number; best: number } {
  // Ensemble des jours où l'habitude est faite.
  const done = new Set<string>();
  for (const [date, day] of Object.entries(log)) {
    if (day[habitId]) done.add(date);
  }
  if (done.size === 0) return { current: 0, best: 0 };

  // Meilleure série : on balaie du premier au dernier jour.
  const sorted = [...done].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const date of sorted) {
    if (prev && addDaysKey(prev, 1) === date) {
      run += 1;
    } else {
      run = 1;
    }
    best = Math.max(best, run);
    prev = date;
  }

  // Série en cours : on part d'aujourd'hui (ou hier si pas encore fait aujourd'hui).
  let cursor = todayKey();
  if (!done.has(cursor)) cursor = addDaysKey(cursor, -1);
  let current = 0;
  while (done.has(cursor)) {
    current += 1;
    cursor = addDaysKey(cursor, -1);
  }

  return { current, best };
}

/** Moyenne de complétion (0..1) sur les jours renseignés d'une année. */
export function yearHabitAverage(
  log: HabitLog,
  habits: Habit[],
  year: number,
): number {
  const days = Object.keys(log).filter(
    (k) => k.startsWith(`${year}-`) && log[k] && Object.keys(log[k]).length,
  );
  if (days.length === 0) return 0;
  const total = days.reduce((sum, k) => sum + dayRate(log, k, habits), 0);
  return total / days.length;
}

/** Moyenne de complétion (0..1) sur un mois donné (0-indexé). */
export function monthHabitAverage(
  log: HabitLog,
  habits: Habit[],
  year: number,
  month: number,
): number {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  const days = Object.keys(log).filter(
    (k) => k.startsWith(prefix) && log[k] && Object.keys(log[k]).length,
  );
  if (days.length === 0) return 0;
  const total = days.reduce((sum, k) => sum + dayRate(log, k, habits), 0);
  return total / days.length;
}

// ── Budget ───────────────────────────────────────────────────

export interface MonthSummary {
  revenu: number;
  depense: number;
  epargne: number;
  /** Reste à vivre = revenus − dépenses − épargne. */
  resteAVivre: number;
}

function inMonth(tx: Transaction, year: number, month: number): boolean {
  return tx.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}-`);
}

export function monthSummary(
  budget: BudgetState,
  year: number,
  month: number,
): MonthSummary {
  let revenu = 0;
  let depense = 0;
  let epargne = 0;
  for (const tx of budget.transactions) {
    if (!inMonth(tx, year, month)) continue;
    if (tx.type === 'revenu') revenu += tx.amount;
    else if (tx.type === 'depense') depense += tx.amount;
    else epargne += tx.amount;
  }
  return { revenu, depense, epargne, resteAVivre: revenu - depense - epargne };
}

/** Épargne cumulée (toutes transactions d'épargne) sur une année. */
export function cumulativeSavings(budget: BudgetState, year?: number): number {
  return budget.transactions
    .filter(
      (t) => t.type === 'epargne' && (year ? t.date.startsWith(`${year}-`) : true),
    )
    .reduce((s, t) => s + t.amount, 0);
}

export interface MonthlyPoint {
  month: number;
  label: string;
  revenu: number;
  depense: number;
  epargne: number;
}

/** Série sur les 12 mois d'une année. */
export function monthlyBudgetSeries(
  budget: BudgetState,
  year: number,
  labels: readonly string[],
): MonthlyPoint[] {
  return Array.from({ length: 12 }, (_, m) => {
    const s = monthSummary(budget, year, m);
    return {
      month: m,
      label: labels[m],
      revenu: s.revenu,
      depense: s.depense,
      epargne: s.epargne,
    };
  });
}

// ── Objectifs ────────────────────────────────────────────────

export function goalsAchieved(goals: GoalsState): number {
  return goals.filter((g) => g.status === 'atteint').length;
}

export function goalProgress(goals: GoalsState, month: number): number {
  const g = goals.find((x) => x.month === month);
  if (!g) return 0;
  const tasks = g.weeks.flatMap((w) => w.tasks);
  if (tasks.length === 0) return 0;
  return tasks.filter((t) => t.done).length / tasks.length;
}
