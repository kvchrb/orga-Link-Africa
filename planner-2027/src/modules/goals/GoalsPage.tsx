import { useStore } from '../../store/store';
import { GoalCard } from './GoalCard';
import { goalsAchieved } from '../../lib/compute';

export function GoalsPage() {
  const { goals } = useStore();
  const achieved = goalsAchieved(goals);
  const currentMonth = new Date().getMonth();

  return (
    <div className="space-y-4">
      <div className="card-raised flex items-center justify-between">
        <div>
          <p className="label">Objectifs atteints</p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-white">
            {achieved}
            <span className="text-base font-medium text-zinc-500"> / 12</span>
          </p>
        </div>
        <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-teal shadow-glow-sm transition-all duration-700"
            style={{ width: `${(achieved / 12) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-2.5">
        {goals.map((goal) => (
          <GoalCard
            key={goal.month}
            goal={goal}
            defaultOpen={goal.month === currentMonth}
          />
        ))}
      </div>
    </div>
  );
}
