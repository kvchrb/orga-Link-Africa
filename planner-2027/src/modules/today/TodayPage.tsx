import { useMemo } from 'react';
import { useStore } from '../../store/store';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { ScheduleTimeline } from './ScheduleTimeline';
import { HabitChecklist } from './HabitChecklist';
import { DailyJournal } from './DailyJournal';
import {
  daysUntilHorizon,
  formatFullDate,
  todayKey,
} from '../../lib/date';
import { completedCount, dayRate } from '../../lib/compute';
import type { TabId } from '../../components/layout/tabs';

export function TodayPage({ onNavigate }: { onNavigate: (t: TabId) => void }) {
  const { habits } = useStore();
  const now = useMemo(() => new Date(), []);
  const today = todayKey();

  const rate = dayRate(habits.log, today, habits.habits);
  const done = completedCount(habits.log, today, habits.habits);
  const total = habits.habits.length;
  const remaining = daysUntilHorizon(now);

  return (
    <div className="space-y-6">
      {/* En-tête du jour */}
      <section className="card-raised overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="label">Aujourd'hui</p>
            <p className="mt-1 text-lg font-bold capitalize leading-tight text-white">
              {formatFullDate(now)}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal/10 px-3 py-1">
              <span className="text-sm font-bold tabular-nums text-teal glow-text">
                J-{remaining}
              </span>
              <span className="text-xs text-zinc-400">avant la fin de 2027</span>
            </div>
          </div>
          <ProgressRing
            value={rate}
            size={104}
            stroke={10}
            sublabel={`${done}/${total}`}
          />
        </div>
      </section>

      {/* Programme du jour */}
      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">
          Programme du jour
        </h2>
        <ScheduleTimeline date={now} />
      </section>

      {/* Habitudes du jour */}
      <section>
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-sm font-bold text-white">Habitudes du jour</h2>
          <button
            onClick={() => onNavigate('habitudes')}
            className="text-xs font-medium text-teal hover:text-teal-soft"
          >
            Tout voir →
          </button>
        </div>
        <HabitChecklist />
      </section>

      {/* Bilan du jour */}
      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">Bilan du jour</h2>
        <DailyJournal />
      </section>
    </div>
  );
}
