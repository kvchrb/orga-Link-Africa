import { useStore } from '../../store/store';
import {
  cumulativeSavings,
  goalsAchieved,
  yearHabitAverage,
} from '../../lib/compute';
import { daysUntilHorizon } from '../../lib/date';
import { formatFcfa } from '../../lib/format';

export function KpiGrid({ year }: { year: number }) {
  const { habits, budget, goals } = useStore();

  const habitPct = Math.round(
    yearHabitAverage(habits.log, habits.habits, year) * 100,
  );
  const saved = cumulativeSavings(budget, year);
  const achieved = goalsAchieved(goals);
  const remaining = daysUntilHorizon();

  const kpis = [
    { label: '% habitudes (année)', value: `${habitPct}%`, tone: 'text-teal' },
    { label: 'Épargne cumulée', value: formatFcfa(saved), tone: 'text-sky-300', small: true },
    { label: 'Objectifs atteints', value: `${achieved}/12`, tone: 'text-amber-300' },
    { label: 'Jours restants', value: `J-${remaining}`, tone: 'text-white' },
  ];

  return (
    <div className="grid grid-cols-2 gap-2">
      {kpis.map((k) => (
        <div key={k.label} className="card">
          <p className="label">{k.label}</p>
          <p
            className={`mt-1 font-bold tabular-nums ${k.tone} ${
              k.small ? 'text-base' : 'text-xl'
            }`}
          >
            {k.value}
          </p>
        </div>
      ))}
    </div>
  );
}
