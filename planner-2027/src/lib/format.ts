// Formatage de la devise FCFA : "150 000 FCFA" (espace fine insécable).

const NBSP = ' '; // espace fine insécable, séparateur de milliers

export function formatFcfa(amount: number): string {
  const n = Math.round(Math.abs(amount));
  const sign = amount < 0 ? '-' : '';
  const grouped = n.toLocaleString('fr-FR').replace(/\s/g, NBSP);
  return `${sign}${grouped}${NBSP}FCFA`;
}

/** Version compacte : 150k, 1,2M (pour les axes de graphiques). */
export function formatFcfaCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) return `${sign}${(abs / 1_000_000).toFixed(abs % 1_000_000 ? 1 : 0)}M`;
  if (abs >= 1_000) return `${sign}${Math.round(abs / 1_000)}k`;
  return `${sign}${abs}`;
}

/** Nombre simple avec séparateurs : "12 500". */
export function formatNumber(n: number): string {
  return Math.round(n).toLocaleString('fr-FR').replace(/\s/g, NBSP);
}
