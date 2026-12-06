import type {
  BudgetState,
  GoalsState,
  HabitsState,
  Journal,
  Transaction,
} from '../types';
import { DEFAULT_HABITS } from './habits';
import { defaultGoals } from './goals';
import { DEFAULT_SAVINGS_GOAL } from './budget';
import { dateKey } from '../lib/date';

// ─────────────────────────────────────────────────────────────
// Données de démo — DÉSACTIVABLES depuis Réglages.
// Génère un historique plausible pour que l'app ne soit pas vide
// à la première ouverture.
// ─────────────────────────────────────────────────────────────

// Générateur pseudo-aléatoire déterministe (pour un rendu stable).
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function demoHabits(): HabitsState {
  const rand = mulberry32(2027);
  const log: HabitsState['log'] = {};
  const today = new Date();
  // 50 derniers jours
  for (let i = 0; i < 50; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = dateKey(d);
    const dayEntry: Record<string, boolean> = {};
    // Taux de réussite plus élevé récemment
    const base = 0.55 + (50 - i) / 110;
    for (const h of DEFAULT_HABITS) {
      dayEntry[h.id] = rand() < base;
    }
    log[key] = dayEntry;
  }
  return { habits: DEFAULT_HABITS.map((h) => ({ ...h })), log };
}

export function demoJournal(): Journal {
  const today = new Date();
  const entry = (offset: number, text: string): [string, string] => {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    return [dateKey(d), text];
  };
  return Object.fromEntries([
    entry(0, 'Bonne énergie. Réveil nickel, séance de sport faite.'),
    entry(1, 'Journée dense au boulot, bloc business productif.'),
    entry(2, 'Un peu fatigué mais contenu publié comme prévu.'),
    entry(5, 'Grosse avancée sur le bot WhatsApp 🚀'),
    entry(7, 'Bilan de semaine : discipline en hausse.'),
  ]);
}

export function demoBudget(): BudgetState {
  const transactions: Transaction[] = [];
  const now = new Date();
  let id = 1;
  const add = (t: Omit<Transaction, 'id'>) =>
    transactions.push({ ...t, id: `demo-${id++}` });

  // 3 derniers mois
  for (let m = 2; m >= 0; m--) {
    const month = new Date(now.getFullYear(), now.getMonth() - m, 1);
    const y = month.getFullYear();
    const mo = month.getMonth();
    const day = (d: number) => dateKey(new Date(y, mo, d));

    add({ type: 'revenu', amount: 350_000, category: 'Salaire', date: day(2), note: 'Salaire' });
    add({ type: 'revenu', amount: 90_000 + m * 15_000, category: 'The Circle', date: day(10) });
    add({ type: 'revenu', amount: 60_000, category: 'Freelance', date: day(18) });
    add({ type: 'depense', amount: 120_000, category: 'Fixes', date: day(3), note: 'Loyer + abos' });
    add({ type: 'depense', amount: 45_000, category: 'Nourriture', date: day(8) });
    add({ type: 'depense', amount: 25_000, category: 'Transport', date: day(12) });
    add({ type: 'depense', amount: 30_000, category: 'Sorties', date: day(20) });
    add({ type: 'epargne', amount: 100_000 + m * 10_000, category: 'Épargne', date: day(25) });
  }

  return { transactions, monthlySavingsGoal: DEFAULT_SAVINGS_GOAL };
}

export function demoGoals(): GoalsState {
  const goals = defaultGoals();
  const currentMonth = new Date().getMonth();
  return goals.map((g) => {
    if (g.month < currentMonth) {
      // Mois passés : atteints, tâches cochées
      return {
        ...g,
        status: 'atteint',
        weeks: g.weeks.map((w) => ({
          ...w,
          tasks: w.tasks.map((t) => ({ ...t, done: true })),
        })),
      };
    }
    if (g.month === currentMonth) {
      // Mois en cours : partiellement fait
      let flip = true;
      return {
        ...g,
        status: 'en_cours',
        weeks: g.weeks.map((w, wi) => ({
          ...w,
          tasks: w.tasks.map((t) => {
            flip = !flip;
            return { ...t, done: wi < 2 && flip };
          }),
        })),
      };
    }
    return g;
  });
}
