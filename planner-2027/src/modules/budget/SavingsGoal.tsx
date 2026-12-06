import { useEffect, useState } from 'react';
import { useStore } from '../../store/store';
import { formatFcfa } from '../../lib/format';
import { IconEdit } from '../../components/ui/icons';

export function SavingsGoal({ saved }: { saved: number }) {
  const { budget, setSavingsGoal } = useStore();
  const goal = budget.monthlySavingsGoal;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(goal));

  useEffect(() => setDraft(String(goal)), [goal]);

  const pct = goal > 0 ? Math.min(1, saved / goal) : 0;
  const reached = saved >= goal && goal > 0;

  const commit = () => {
    setSavingsGoal(Number(draft) || 0);
    setEditing(false);
  };

  return (
    <div className="card">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold text-white">Objectif d'épargne du mois</p>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-1 text-xs font-medium text-teal hover:text-teal-soft"
          >
            <IconEdit width={14} height={14} /> Modifier
          </button>
        )}
      </div>

      {editing ? (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="number"
              inputMode="numeric"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && commit()}
              autoFocus
              className="input pr-14 tabular-nums"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">
              FCFA
            </span>
          </div>
          <button onClick={commit} className="btn-primary !px-4">
            OK
          </button>
        </div>
      ) : (
        <p className="mb-2 text-sm tabular-nums text-zinc-400">
          <span className={reached ? 'text-teal' : 'text-white'}>
            {formatFcfa(saved)}
          </span>{' '}
          / {formatFcfa(goal)}
        </p>
      )}

      {/* Barre de progression */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            reached ? 'bg-teal shadow-glow-sm' : 'bg-teal/70'
          }`}
          style={{ width: `${pct * 100}%` }}
        />
      </div>
      <p className="mt-1.5 text-right text-xs font-medium tabular-nums text-zinc-500">
        {Math.round(pct * 100)}% {reached && '🎉'}
      </p>
    </div>
  );
}
