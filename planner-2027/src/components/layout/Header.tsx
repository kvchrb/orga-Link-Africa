import { IconSettings } from '../ui/icons';

interface HeaderProps {
  title: string;
  onOpenSettings: () => void;
}

export function Header({ title, onOpenSettings }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-white/5 bg-ink-900/80 backdrop-blur-lg"
      style={{ paddingTop: 'var(--sat)' }}
    >
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        <div>
          <h1 className="text-lg font-bold leading-tight text-white">
            {title}
          </h1>
          <p className="text-[11px] font-medium italic text-teal/80 glow-text">
            Pas de limites, juste l'audace.
          </p>
        </div>
        <button
          onClick={onOpenSettings}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Réglages & sauvegarde"
        >
          <IconSettings width={20} height={20} />
        </button>
      </div>
    </header>
  );
}
