import { TABS, type TabId } from './tabs';

interface TabBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-900/90 backdrop-blur-lg"
      style={{ paddingBottom: 'var(--sab)' }}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          const Icon = tab.icon;
          return (
            <li key={tab.id} className="flex-1">
              <button
                onClick={() => onChange(tab.id)}
                className="group flex w-full flex-col items-center gap-1 py-2.5 transition"
                aria-current={isActive ? 'page' : undefined}
              >
                <span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition ${
                    isActive
                      ? 'bg-teal/15 text-teal shadow-glow-sm'
                      : 'text-zinc-500 group-hover:text-zinc-300'
                  }`}
                >
                  <Icon width={21} height={21} />
                </span>
                <span
                  className={`text-[10px] font-medium leading-none transition ${
                    isActive ? 'text-teal' : 'text-zinc-500'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
