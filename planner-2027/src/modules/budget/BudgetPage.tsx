import { useMemo, useState } from 'react';
import { useStore } from '../../store/store';
import { MonthSummary } from './MonthSummary';
import { SavingsGoal } from './SavingsGoal';
import { TransactionForm } from './TransactionForm';
import { monthSummary } from '../../lib/compute';
import { formatFcfa } from '../../lib/format';
import { MONTH_NAMES } from '../../config/goals';
import { TX_TYPE_LABEL } from '../../config/budget';
import { parseKey } from '../../lib/date';
import { IconTrash } from '../../components/ui/icons';
import type { TxType } from '../../types';

const SIGN: Record<TxType, string> = {
  revenu: '+',
  depense: '−',
  epargne: '→',
};
const TONE: Record<TxType, string> = {
  revenu: 'text-teal',
  depense: 'text-red-300',
  epargne: 'text-sky-300',
};

export function BudgetPage() {
  const { budget, removeTransaction } = useStore();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const summary = useMemo(
    () => monthSummary(budget, year, month),
    [budget, year, month],
  );

  const monthTx = useMemo(() => {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
    return budget.transactions
      .filter((t) => t.date.startsWith(prefix))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [budget, year, month]);

  const go = (delta: number) => {
    const m = month + delta;
    if (m < 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else if (m > 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth(m);
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation mois */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => go(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10"
          aria-label="Mois précédent"
        >
          ‹
        </button>
        <p className="text-base font-bold capitalize text-white">
          {MONTH_NAMES[month]} {year}
        </p>
        <button
          onClick={() => go(1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10"
          aria-label="Mois suivant"
        >
          ›
        </button>
      </div>

      <MonthSummary summary={summary} />

      <SavingsGoal saved={summary.epargne} />

      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">
          Nouvelle transaction
        </h2>
        <TransactionForm />
      </section>

      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">
          Transactions du mois{' '}
          <span className="text-xs font-normal text-zinc-500">
            ({monthTx.length})
          </span>
        </h2>
        {monthTx.length === 0 ? (
          <p className="card text-center text-sm text-zinc-500">
            Aucune transaction ce mois-ci.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {monthTx.map((t) => (
              <li
                key={t.id}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5"
              >
                <div className="w-10 shrink-0 text-center">
                  <span className="text-xs font-semibold tabular-nums text-zinc-400">
                    {parseKey(t.date).getDate()}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {t.category}
                  </p>
                  {t.note && (
                    <p className="truncate text-xs text-zinc-500">{t.note}</p>
                  )}
                </div>
                <span className={`text-sm font-bold tabular-nums ${TONE[t.type]}`}>
                  {SIGN[t.type]}
                  {formatFcfa(t.amount).replace(/^-/, '')}
                </span>
                <button
                  onClick={() => removeTransaction(t.id)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-600 transition hover:bg-red-500/10 hover:text-red-300"
                  aria-label={`Supprimer ${TX_TYPE_LABEL[t.type]} ${t.category}`}
                >
                  <IconTrash width={16} height={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
