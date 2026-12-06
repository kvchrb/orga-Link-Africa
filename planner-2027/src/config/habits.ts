import type { Habit } from '../types';

// ─────────────────────────────────────────────────────────────
// 6 habitudes par défaut — ÉDITABLE
// L'utilisateur peut ensuite ajouter / renommer / supprimer
// directement dans l'app (module Habitudes).
// ─────────────────────────────────────────────────────────────
export const DEFAULT_HABITS: Habit[] = [
  { id: 'reveil', name: 'Réveil 5h30', icon: '⏰', order: 0 },
  { id: 'sport', name: 'Sport', icon: '🏃', order: 1 },
  { id: 'anglais', name: 'Anglais 30 min', icon: '🇬🇧', order: 2 },
  { id: 'contenu', name: 'Contenu publié', icon: '🎬', order: 3 },
  { id: 'business', name: 'Bloc business 2h', icon: '💼', order: 4 },
  { id: 'bilan', name: 'Bilan du jour', icon: '📝', order: 5 },
];
