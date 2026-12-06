import { HabitHeatmap } from './HabitHeatmap';
import { StreakList } from './StreakList';
import { HabitManager } from './HabitManager';

export function HabitsPage() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">
          Calendrier du mois
        </h2>
        <HabitHeatmap />
      </section>

      <section>
        <h2 className="mb-2 px-1 text-sm font-bold text-white">Séries</h2>
        <StreakList />
      </section>

      <section>
        <div className="mb-2 px-1">
          <h2 className="text-sm font-bold text-white">Mes habitudes</h2>
          <p className="text-xs text-zinc-500">
            Ajoute, renomme ou supprime. Les modifications sont instantanées.
          </p>
        </div>
        <HabitManager />
      </section>
    </div>
  );
}
