import type { BackupFile } from '../types';
import { STORAGE_KEYS, readJson, writeJson } from './storage';

const BACKUP_VERSION = 1;

// On sauvegarde tous les modules de données (pas l'onglet actif).
const BACKED_UP_KEYS = [
  STORAGE_KEYS.habits,
  STORAGE_KEYS.journal,
  STORAGE_KEYS.budget,
  STORAGE_KEYS.goals,
  STORAGE_KEYS.settings,
];

/** Construit l'objet de sauvegarde à partir du localStorage courant. */
export function buildBackup(): BackupFile {
  const data: Record<string, unknown> = {};
  for (const key of BACKED_UP_KEYS) {
    const raw = localStorage.getItem(key);
    if (raw != null) {
      try {
        data[key] = JSON.parse(raw);
      } catch {
        /* clé illisible ignorée */
      }
    }
  }
  return {
    app: 'planner-2027',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
}

/** Déclenche le téléchargement d'un fichier JSON de sauvegarde. */
export function downloadBackup(): void {
  const backup = buildBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `planner-2027-sauvegarde-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export interface ImportResult {
  ok: boolean;
  message: string;
}

/** Valide puis écrit une sauvegarde importée dans le localStorage. */
export function applyBackup(text: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, message: 'Fichier illisible (JSON invalide).' };
  }

  const backup = parsed as Partial<BackupFile>;
  if (!backup || backup.app !== 'planner-2027' || typeof backup.data !== 'object') {
    return {
      ok: false,
      message: "Ce fichier n'est pas une sauvegarde Planner 2027.",
    };
  }

  const data = backup.data as Record<string, unknown>;
  let count = 0;
  for (const key of BACKED_UP_KEYS) {
    if (key in data) {
      writeJson(key, data[key]);
      count++;
    }
  }

  if (count === 0) {
    return { ok: false, message: 'Aucune donnée reconnue dans le fichier.' };
  }
  return {
    ok: true,
    message: `Sauvegarde importée (${count} module${count > 1 ? 's' : ''}). Rechargement…`,
  };
}

/** Efface toutes les données Planner 2027 du localStorage. */
export function wipeAll(): void {
  for (const key of Object.values(STORAGE_KEYS)) {
    localStorage.removeItem(key);
  }
}

/** Lecture utilitaire (réutilise readJson pour cohérence). */
export { readJson };
