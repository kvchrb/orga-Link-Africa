// Clés localStorage — une par module (+ réglages).
export const STORAGE_KEYS = {
  habits: 'planner2027.habits',
  journal: 'planner2027.journal',
  budget: 'planner2027.budget',
  goals: 'planner2027.goals',
  settings: 'planner2027.settings',
  activeTab: 'planner2027.activeTab',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota dépassé ou mode privé : on ignore silencieusement.
  }
}
