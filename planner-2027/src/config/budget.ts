import type { TxType } from '../types';

// ─────────────────────────────────────────────────────────────
// Catégories de budget — ÉDITABLE
// ─────────────────────────────────────────────────────────────
export const INCOME_CATEGORIES = [
  'Salaire',
  'The Circle',
  'Freelance',
  'Bot WhatsApp',
  'Autre',
] as const;

export const EXPENSE_CATEGORIES = [
  'Fixes',
  'Transport',
  'Nourriture',
  'Sorties',
  'Business',
  'Autre',
] as const;

export const SAVINGS_CATEGORIES = ['Épargne', 'Investissement', 'Autre'] as const;

export function categoriesFor(type: TxType): readonly string[] {
  if (type === 'revenu') return INCOME_CATEGORIES;
  if (type === 'depense') return EXPENSE_CATEGORIES;
  return SAVINGS_CATEGORIES;
}

export const TX_TYPE_LABEL: Record<TxType, string> = {
  revenu: 'Revenu',
  depense: 'Dépense',
  epargne: 'Épargne',
};

/** Objectif d'épargne mensuel par défaut (FCFA). */
export const DEFAULT_SAVINGS_GOAL = 150_000;
