import { useStore } from '../../store/store';
import { todayKey } from '../../lib/date';
import { IconCheck } from '../../components/ui/icons';

export function HabitChecklist() {
  const { habits, toggleHabit } = useStore();
  const today = todayKey();
  const sorted = [...habits.habits].sort((a, b) => a.order - b.order);
  const log = habits.log[today] ?? {};

  if (sorted.length === 0) {
    return (
      <p className="text-sm text-zinc-500">
        Aucune habitude. Ajoute-les dans l’onglet Habitudes.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {sorted.map((h) => {
        const done = !!log[h.id];
        return (
          <li key={h.id}>
            <button
              onClick={() => toggleHabit(today, h.id)}
              className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition active:scale-[0.99] ${
                done
                  ? 'border-teal/30 bg-teal/10'
                  : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
              }`}
              aria-pressed={done}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${
                  done
                    ? 'border-teal bg-teal text-ink-900 shadow-glow-sm animate-pop'
                    : 'border-white/20 text-transparent'
                }`}
              >
                <IconCheck width={16} height={16} />
              </span>
              <span className="text-base leading-none">{h.icon}</span>
              <span
                className={`flex-1 text-sm font-medium ${
                  done ? 'text-white' : 'text-zinc-300'
                }`}
              >
                {h.name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
