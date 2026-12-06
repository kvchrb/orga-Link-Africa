import { useStore } from '../../store/store';
import { habitStreak } from '../../lib/compute';

export function StreakList() {
  const { habits } = useStore();
  const sorted = [...habits.habits].sort((a, b) => a.order - b.order);

  if (sorted.length === 0) return null;

  return (
    <ul className="space-y-2">
      {sorted.map((h) => {
        const { current, best } = habitStreak(habits.log, h.id);
        return (
          <li
            key={h.id}
            className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5"
          >
            <span className="text-lg leading-none">{h.icon}</span>
            <span className="flex-1 truncate text-sm font-medium text-zinc-200">
              {h.name}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums ${
                  current > 0
                    ? 'bg-teal/15 text-teal shadow-glow-sm'
                    : 'bg-white/5 text-zinc-500'
                }`}
                title="Série en cours"
              >
                🔥 {current}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium tabular-nums text-zinc-400"
                title="Meilleure série"
              >
                🏆 {best}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
