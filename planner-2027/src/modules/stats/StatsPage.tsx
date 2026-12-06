import { KpiGrid } from './KpiGrid';
import { MonthlyChart } from './MonthlyChart';
import { IncomeExpenseChart } from './IncomeExpenseChart';
import type { TabId } from '../../components/layout/tabs';

export function StatsPage({ onNavigate }: { onNavigate: (t: TabId) => void }) {
  // Statistiques de l'année en cours (2026 aujourd'hui, 2027 ensuite).
  const year = new Date().getFullYear();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold text-white">Tableau de bord {year}</h2>
        <button
          onClick={() => onNavigate('objectifs')}
          className="text-xs font-medium text-teal hover:text-teal-soft"
        >
          Objectifs →
        </button>
      </div>

      <KpiGrid year={year} />
      <MonthlyChart year={year} />
      <IncomeExpenseChart year={year} />

      <p className="pb-2 text-center text-[11px] text-zinc-600">
        Les statistiques couvrent l'année {year}.
      </p>
    </div>
  );
}
