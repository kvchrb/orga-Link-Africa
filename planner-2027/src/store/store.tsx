import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import type {
  BudgetState,
  GoalStatus,
  GoalsState,
  Habit,
  HabitsState,
  Journal,
  Settings,
  Transaction,
} from '../types';
import { STORAGE_KEYS, writeJson } from '../lib/storage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_HABITS } from '../config/habits';
import { defaultGoals } from '../config/goals';
import { DEFAULT_SAVINGS_GOAL } from '../config/budget';
import {
  demoBudget,
  demoGoals,
  demoHabits,
  demoJournal,
} from '../config/demo';

// ── Valeurs par défaut (état vierge, sans démo) ──────────────
const emptyHabits = (): HabitsState => ({
  habits: DEFAULT_HABITS.map((h) => ({ ...h })),
  log: {},
});
const emptyJournal = (): Journal => ({});
const emptyBudget = (): BudgetState => ({
  transactions: [],
  monthlySavingsGoal: DEFAULT_SAVINGS_GOAL,
});
const emptyGoals = (): GoalsState => defaultGoals();

/**
 * Amorçage au tout premier lancement : si aucun réglage n'existe,
 * on considère que l'app est neuve et on injecte les données de démo.
 * Appelé une seule fois depuis main.tsx, avant le rendu.
 */
export function bootstrap(): void {
  if (localStorage.getItem(STORAGE_KEYS.settings) != null) return;
  writeJson(STORAGE_KEYS.settings, { demoEnabled: true } satisfies Settings);
  writeJson(STORAGE_KEYS.habits, demoHabits());
  writeJson(STORAGE_KEYS.journal, demoJournal());
  writeJson(STORAGE_KEYS.budget, demoBudget());
  writeJson(STORAGE_KEYS.goals, demoGoals());
}

const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

interface Store {
  // Slices
  habits: HabitsState;
  journal: Journal;
  budget: BudgetState;
  goals: GoalsState;
  settings: Settings;

  // Habitudes
  toggleHabit: (date: string, habitId: string) => void;
  addHabit: (name: string, icon?: string) => void;
  renameHabit: (id: string, name: string, icon?: string) => void;
  removeHabit: (id: string) => void;

  // Journal
  setJournalEntry: (date: string, text: string) => void;

  // Budget
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  removeTransaction: (id: string) => void;
  setSavingsGoal: (amount: number) => void;

  // Objectifs
  setGoalStatus: (month: number, status: GoalStatus) => void;
  toggleTask: (month: number, weekIndex: number, taskId: string) => void;

  // Réglages / données de démo
  enableDemo: () => void;
  disableDemo: () => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [habits, setHabits] = useLocalStorage<HabitsState>(
    STORAGE_KEYS.habits,
    emptyHabits,
  );
  const [journal, setJournal] = useLocalStorage<Journal>(
    STORAGE_KEYS.journal,
    emptyJournal,
  );
  const [budget, setBudget] = useLocalStorage<BudgetState>(
    STORAGE_KEYS.budget,
    emptyBudget,
  );
  const [goals, setGoals] = useLocalStorage<GoalsState>(
    STORAGE_KEYS.goals,
    emptyGoals,
  );
  const [settings, setSettings] = useLocalStorage<Settings>(
    STORAGE_KEYS.settings,
    { demoEnabled: false },
  );

  // ── Habitudes ──────────────────────────────────────────────
  const toggleHabit = useCallback(
    (date: string, habitId: string) => {
      setHabits((prev) => {
        const day = { ...(prev.log[date] ?? {}) };
        day[habitId] = !day[habitId];
        return { ...prev, log: { ...prev.log, [date]: day } };
      });
    },
    [setHabits],
  );

  const addHabit = useCallback(
    (name: string, icon?: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setHabits((prev) => {
        const habit: Habit = {
          id: uid(),
          name: trimmed,
          icon: icon?.trim() || '✅',
          order: prev.habits.length,
        };
        return { ...prev, habits: [...prev.habits, habit] };
      });
    },
    [setHabits],
  );

  const renameHabit = useCallback(
    (id: string, name: string, icon?: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setHabits((prev) => ({
        ...prev,
        habits: prev.habits.map((h) =>
          h.id === id ? { ...h, name: trimmed, icon: icon ?? h.icon } : h,
        ),
      }));
    },
    [setHabits],
  );

  const removeHabit = useCallback(
    (id: string) => {
      setHabits((prev) => {
        const log: HabitsState['log'] = {};
        for (const [date, day] of Object.entries(prev.log)) {
          const { [id]: _removed, ...rest } = day;
          log[date] = rest;
        }
        return {
          habits: prev.habits.filter((h) => h.id !== id),
          log,
        };
      });
    },
    [setHabits],
  );

  // ── Journal ────────────────────────────────────────────────
  const setJournalEntry = useCallback(
    (date: string, text: string) => {
      setJournal((prev) => {
        if (!text.trim()) {
          const { [date]: _omit, ...rest } = prev;
          return rest;
        }
        return { ...prev, [date]: text };
      });
    },
    [setJournal],
  );

  // ── Budget ─────────────────────────────────────────────────
  const addTransaction = useCallback(
    (tx: Omit<Transaction, 'id'>) => {
      setBudget((prev) => ({
        ...prev,
        transactions: [{ ...tx, id: uid() }, ...prev.transactions],
      }));
    },
    [setBudget],
  );

  const removeTransaction = useCallback(
    (id: string) => {
      setBudget((prev) => ({
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      }));
    },
    [setBudget],
  );

  const setSavingsGoal = useCallback(
    (amount: number) => {
      setBudget((prev) => ({
        ...prev,
        monthlySavingsGoal: Math.max(0, Math.round(amount) || 0),
      }));
    },
    [setBudget],
  );

  // ── Objectifs ──────────────────────────────────────────────
  const setGoalStatus = useCallback(
    (month: number, status: GoalStatus) => {
      setGoals((prev) =>
        prev.map((g) => (g.month === month ? { ...g, status } : g)),
      );
    },
    [setGoals],
  );

  const toggleTask = useCallback(
    (month: number, weekIndex: number, taskId: string) => {
      setGoals((prev) =>
        prev.map((g) => {
          if (g.month !== month) return g;
          return {
            ...g,
            weeks: g.weeks.map((w) =>
              w.index !== weekIndex
                ? w
                : {
                    ...w,
                    tasks: w.tasks.map((t) =>
                      t.id === taskId ? { ...t, done: !t.done } : t,
                    ),
                  },
            ),
          };
        }),
      );
    },
    [setGoals],
  );

  // ── Données de démo ────────────────────────────────────────
  const enableDemo = useCallback(() => {
    setHabits(demoHabits());
    setJournal(demoJournal());
    setBudget(demoBudget());
    setGoals(demoGoals());
    setSettings({ demoEnabled: true });
  }, [setHabits, setJournal, setBudget, setGoals, setSettings]);

  const disableDemo = useCallback(() => {
    setHabits(emptyHabits());
    setJournal(emptyJournal());
    setBudget(emptyBudget());
    setGoals(emptyGoals());
    setSettings({ demoEnabled: false });
  }, [setHabits, setJournal, setBudget, setGoals, setSettings]);

  const value = useMemo<Store>(
    () => ({
      habits,
      journal,
      budget,
      goals,
      settings,
      toggleHabit,
      addHabit,
      renameHabit,
      removeHabit,
      setJournalEntry,
      addTransaction,
      removeTransaction,
      setSavingsGoal,
      setGoalStatus,
      toggleTask,
      enableDemo,
      disableDemo,
    }),
    [
      habits,
      journal,
      budget,
      goals,
      settings,
      toggleHabit,
      addHabit,
      renameHabit,
      removeHabit,
      setJournalEntry,
      addTransaction,
      removeTransaction,
      setSavingsGoal,
      setGoalStatus,
      toggleTask,
      enableDemo,
      disableDemo,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore doit être utilisé dans <StoreProvider>');
  return ctx;
}
