import { lazy, Suspense, useState } from 'react';
import { Header } from './components/layout/Header';
import { TabBar } from './components/layout/TabBar';
import { SettingsSheet } from './components/layout/SettingsSheet';
import { TABS, type TabId } from './components/layout/tabs';
import { useLocalStorage } from './hooks/useLocalStorage';
import { STORAGE_KEYS } from './lib/storage';
import { TodayPage } from './modules/today/TodayPage';
import { HabitsPage } from './modules/habits/HabitsPage';
import { BudgetPage } from './modules/budget/BudgetPage';
import { GoalsPage } from './modules/goals/GoalsPage';

// Les graphiques (Recharts) sont lourds : chargés à la demande.
const StatsPage = lazy(() =>
  import('./modules/stats/StatsPage').then((m) => ({ default: m.StatsPage })),
);

const HEADER_TITLE: Record<TabId, string> = {
  today: "Aujourd'hui",
  habitudes: 'Habitudes',
  budget: 'Budget',
  objectifs: 'Objectifs',
  stats: 'Statistiques',
};

export function App() {
  const [active, setActive] = useLocalStorage<TabId>(
    STORAGE_KEYS.activeTab,
    'today',
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  const tab = TABS.some((t) => t.id === active) ? active : 'today';

  return (
    <div className="mx-auto min-h-full max-w-md pb-24">
      <Header
        title={HEADER_TITLE[tab]}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main key={tab} className="px-4 pt-4 animate-fade-in">
        {tab === 'today' && <TodayPage onNavigate={setActive} />}
        {tab === 'habitudes' && <HabitsPage />}
        {tab === 'budget' && <BudgetPage />}
        {tab === 'objectifs' && <GoalsPage />}
        {tab === 'stats' && (
          <Suspense
            fallback={
              <div className="flex justify-center py-16 text-sm text-zinc-500">
                Chargement des statistiques…
              </div>
            }
          >
            <StatsPage onNavigate={setActive} />
          </Suspense>
        )}
      </main>

      <TabBar active={tab} onChange={setActive} />
      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
