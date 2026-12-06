import { useState } from 'react';
import { useStore } from '../../store/store';
import type { GoalStatus, MonthGoal } from '../../types';
import { GOAL_STATUS_LABEL, MONTH_SHORT } from '../../config/goals';
import { goalProgress } from '../../lib/compute';
import { IconChevron } from '../../components/ui/icons';

const STATUS_STYLE: Record<GoalStatus, string> = {
  a_faire: 'bg-white/5 text-zinc-400 border-white/10',
  en_cours: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  atteint: 'bg-teal/15 text-teal border-teal/30',
  rate: 'bg-red-500/15 text-red-300 border-red-500/30',
};

const STATUSES: GoalStatus[] = ['a_faire', 'en_cours', 'atteint', 'rate'];

export function GoalCard({ goal, defaultOpen }: { goal: MonthGoal; defaultOpen?: boolean }) {
  const { toggleTask, setGoalStatus } = useStore();
  const [open, setOpen] = useState(!!defaultOpen);
  const progress = goalProgress([goal], goal.month);

  return (
    <div
      className={`card overflow-hidden ${
        goal.status === 'atteint' ? 'border-teal/20' : ''
      }`}
    >
      {/* En-tête cliquable */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 text-left"
      >
        <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5">
          <span className="text-[10px] font-medium uppercase text-zinc-500">
            {MONTH_SHORT[goal.month]}
          </span>
          <span className="text-xs font-bold tabular-nums text-teal">
            {Math.round(progress * 100)}%
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-white">{goal.theme}</p>
          <p className="truncate text-xs text-zinc-500">{goal.pro}</p>
        </div>
        <span
          className={`chip shrink-0 border ${STATUS_STYLE[goal.status]}`}
        >
          {GOAL_STATUS_LABEL[goal.status]}
        </span>
        <IconChevron
          width={18}
          height={18}
          className={`shrink-0 text-zinc-500 transition ${open ? 'rotate-90' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-4 space-y-4 animate-fade-in">
          {/* Objectifs pro / perso */}
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl bg-white/[0.03] p-3">
              <p className="label">Pro</p>
              <p className="mt-1 text-sm text-zinc-200">{goal.pro}</p>
            </div>
            <div className="rounded-xl bg-white/[0.03] p-3">
              <p className="label">Perso</p>
              <p className="mt-1 text-sm text-zinc-200">{goal.perso}</p>
            </div>
          </div>

          {/* Statut */}
          <div>
            <p className="label mb-1.5">Statut</p>
            <div className="grid grid-cols-4 gap-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => setGoalStatus(goal.month, s)}
                  className={`rounded-lg border py-1.5 text-[11px] font-semibold transition ${
                    goal.status === s
                      ? STATUS_STYLE[s]
                      : 'border-white/10 bg-white/[0.02] text-zinc-500'
                  }`}
                >
                  {GOAL_STATUS_LABEL[s]}
                </button>
              ))}
            </div>
          </div>

          {/* Semaines */}
          <div className="space-y-2">
            {goal.weeks.map((week) => (
              <div key={week.index} className="rounded-xl bg-white/[0.03] p-3">
                <p className="mb-1.5 text-xs font-bold text-zinc-400">
                  Semaine {week.index}
                </p>
                <ul className="space-y-1">
                  {week.tasks.map((task) => (
                    <li key={task.id}>
                      <button
                        onClick={() =>
                          toggleTask(goal.month, week.index, task.id)
                        }
                        className="flex w-full items-start gap-2.5 py-1 text-left"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] transition ${
                            task.done
                              ? 'border-teal bg-teal text-ink-900'
                              : 'border-white/25 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                        <span
                          className={`text-sm ${
                            task.done
                              ? 'text-zinc-500 line-through decoration-zinc-700'
                              : 'text-zinc-200'
                          }`}
                        >
                          {task.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
