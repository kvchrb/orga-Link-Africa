// ─────────────────────────────────────────────────────────────
// Modèles de données partagés — Planner 2027
// Chaque module est stocké sous sa propre clé localStorage.
// ─────────────────────────────────────────────────────────────

/** Date au format "YYYY-MM-DD" (clé de journée). */
export type DateKey = string;

// ── Habitudes ────────────────────────────────────────────────
export interface Habit {
  id: string;
  name: string;
  /** Emoji ou pictogramme court affiché à côté de l'habitude. */
  icon?: string;
  /** Ordre d'affichage. */
  order: number;
}

/** Cases cochées : { "2027-01-05": { habitId: true } }. */
export type HabitLog = Record<DateKey, Record<string, boolean>>;

export interface HabitsState {
  habits: Habit[];
  log: HabitLog;
}

// ── Bilan du jour (journal) ──────────────────────────────────
export type Journal = Record<DateKey, string>;

// ── Budget ───────────────────────────────────────────────────
export type TxType = 'revenu' | 'depense' | 'epargne';

export interface Transaction {
  id: string;
  type: TxType;
  amount: number; // en FCFA, entier positif
  category: string;
  date: DateKey;
  note?: string;
}

export interface BudgetState {
  transactions: Transaction[];
  /** Objectif d'épargne mensuel en FCFA. */
  monthlySavingsGoal: number;
}

// ── Objectifs ────────────────────────────────────────────────
export type GoalStatus = 'a_faire' | 'en_cours' | 'atteint' | 'rate';

export interface SubTask {
  id: string;
  label: string;
  done: boolean;
}

export interface Week {
  /** 1 à 4 */
  index: number;
  tasks: SubTask[];
}

export interface MonthGoal {
  /** 0 = janvier … 11 = décembre */
  month: number;
  theme: string;
  pro: string;
  perso: string;
  status: GoalStatus;
  weeks: Week[];
}

export type GoalsState = MonthGoal[];

// ── Réglages généraux ────────────────────────────────────────
export interface Settings {
  demoEnabled: boolean;
}

// ── Sauvegarde (export / import JSON) ────────────────────────
export interface BackupFile {
  app: 'planner-2027';
  version: number;
  exportedAt: string;
  data: Record<string, unknown>;
}
