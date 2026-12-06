import { useState } from 'react';
import { useStore } from '../../store/store';
import { categoriesFor, TX_TYPE_LABEL } from '../../config/budget';
import type { TxType } from '../../types';
import { todayKey } from '../../lib/date';
import { IconPlus } from '../../components/ui/icons';

const TYPES: TxType[] = ['revenu', 'depense', 'epargne'];

const TYPE_STYLE: Record<TxType, string> = {
  revenu: 'data-[on=true]:bg-teal/20 data-[on=true]:text-teal data-[on=true]:border-teal/40',
  depense: 'data-[on=true]:bg-red-500/15 data-[on=true]:text-red-300 data-[on=true]:border-red-500/40',
  epargne: 'data-[on=true]:bg-sky-500/15 data-[on=true]:text-sky-300 data-[on=true]:border-sky-500/40',
};

export function TransactionForm() {
  const { addTransaction } = useStore();
  const [type, setType] = useState<TxType>('depense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categoriesFor('depense')[0]);
  const [date, setDate] = useState(todayKey());
  const [note, setNote] = useState('');

  const changeType = (t: TxType) => {
    setType(t);
    setCategory(categoriesFor(t)[0]);
  };

  const submit = () => {
    const value = Math.round(Number(amount));
    if (!value || value <= 0) return;
    addTransaction({ type, amount: value, category, date, note: note.trim() || undefined });
    setAmount('');
    setNote('');
  };

  return (
    <div className="card space-y-3">
      {/* Type */}
      <div className="grid grid-cols-3 gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            data-on={type === t}
            onClick={() => changeType(t)}
            className={`rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-zinc-400 transition ${TYPE_STYLE[t]}`}
          >
            {TX_TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      {/* Montant */}
      <div className="relative">
        <input
          type="number"
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          className="input pr-16 text-lg font-bold tabular-nums"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500">
          FCFA
        </span>
      </div>

      {/* Catégorie + date */}
      <div className="grid grid-cols-2 gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input appearance-none"
          aria-label="Catégorie"
        >
          {categoriesFor(type).map((c) => (
            <option key={c} value={c} className="bg-ink-800">
              {c}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input"
          aria-label="Date"
        />
      </div>

      {/* Note */}
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Note (optionnel)"
        className="input"
      />

      <button onClick={submit} disabled={!amount} className="btn-primary w-full">
        <IconPlus width={18} height={18} /> Ajouter la transaction
      </button>
    </div>
  );
}
