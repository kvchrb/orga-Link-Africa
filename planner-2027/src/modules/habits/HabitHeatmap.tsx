import { useMemo, useState } from 'react';
import { useStore } from '../../store/store';
import { dayRate } from '../../lib/compute';
import { dateKey, mondayFirstIndex, todayKey } from '../../lib/date';
import { MONTH_NAMES } from '../../config/goals';

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

function cellClass(rate: number, hasData: boolean): string {
  if (!hasData) return 'bg-white/[0.03] border border-white/5';
  if (rate === 0) return 'bg-white/[0.04] border border-white/5';
  if (rate < 0.25) return 'bg-teal/20';
  if (rate < 0.5) return 'bg-teal/35';
  if (rate < 0.75) return 'bg-teal/55';
  if (rate < 1) return 'bg-teal/75';
  return 'bg-teal shadow-glow-sm';
}

export function HabitHeatmap() {
  const { habits } = useStore();
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const todayK = todayKey();

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const lead = mondayFirstIndex(first);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const out: ({ day: number; key: string } | null)[] = [];
    for (let i = 0; i < lead; i++) out.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      out.push({ day: d, key: dateKey(new Date(year, month, d)) });
    }
    return out;
  }, [year, month]);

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
    <div className="card">
      <div className="mb-3 flex items-center justify-between">
        <button
          onClick={() => go(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10"
          aria-label="Mois précédent"
        >
          ‹
        </button>
        <p className="text-sm font-bold capitalize text-white">
          {MONTH_NAMES[month]} {year}
        </p>
        <button
          onClick={() => go(1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-zinc-300 hover:bg-white/10"
          aria-label="Mois suivant"
        >
          ›
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1.5">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="text-center text-[10px] font-medium text-zinc-600">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, i) => {
          if (!cell) return <div key={`b${i}`} />;
          const hasData = !!habits.log[cell.key];
          const rate = dayRate(habits.log, cell.key, habits.habits);
          const isToday = cell.key === todayK;
          return (
            <div
              key={cell.key}
              title={`${cell.day} — ${Math.round(rate * 100)}%`}
              className={`relative flex aspect-square items-center justify-center rounded-md text-[10px] font-medium ${cellClass(
                rate,
                hasData,
              )} ${isToday ? 'ring-2 ring-white/70' : ''}`}
            >
              <span className={rate >= 0.5 ? 'text-ink-900' : 'text-zinc-500'}>
                {cell.day}
              </span>
            </div>
          );
        })}
      </div>

      {/* Légende */}
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-zinc-500">
        <span>Moins</span>
        <span className="h-3 w-3 rounded-sm bg-white/[0.04]" />
        <span className="h-3 w-3 rounded-sm bg-teal/35" />
        <span className="h-3 w-3 rounded-sm bg-teal/75" />
        <span className="h-3 w-3 rounded-sm bg-teal" />
        <span>Plus</span>
      </div>
    </div>
  );
}
