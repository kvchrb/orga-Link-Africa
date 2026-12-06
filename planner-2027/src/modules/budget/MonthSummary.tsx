import type { MonthSummary as Summary } from '../../lib/compute';
import { formatFcfa } from '../../lib/format';

export function MonthSummary({ summary }: { summary: Summary }) {
  const items = [
    { label: 'Revenus', value: summary.revenu, tone: 'text-teal' },
    { label: 'Dépenses', value: summary.depense, tone: 'text-red-300' },
    { label: 'Épargne', value: summary.epargne, tone: 'text-sky-300' },
    {
      label: 'Reste à vivre',
      value: summary.resteAVivre,
      tone: summary.resteAVivre < 0 ? 'text-red-300' : 'text-white',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((it) => (
        <div key={it.label} className="card">
          <p className="label">{it.label}</p>
          <p className={`mt-1 text-lg font-bold tabular-nums ${it.tone}`}>
            {formatFcfa(it.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
