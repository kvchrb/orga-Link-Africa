import { useState } from 'react';
import { useStore } from '../../store/store';
import { IconPlus, IconTrash } from '../../components/ui/icons';

export function HabitManager() {
  const { habits, addHabit, renameHabit, removeHabit } = useStore();
  const sorted = [...habits.habits].sort((a, b) => a.order - b.order);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('');

  const submit = () => {
    if (!newName.trim()) return;
    addHabit(newName, newIcon);
    setNewName('');
    setNewIcon('');
  };

  return (
    <div className="space-y-2">
      {sorted.map((h) => (
        <div
          key={h.id}
          className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-2.5 py-2"
        >
          <input
            value={h.icon ?? ''}
            onChange={(e) => renameHabit(h.id, h.name, e.target.value)}
            className="h-9 w-9 shrink-0 rounded-lg border border-white/10 bg-ink-800 text-center text-base"
            maxLength={2}
            aria-label={`Emoji de ${h.name}`}
          />
          <input
            value={h.name}
            onChange={(e) => renameHabit(h.id, e.target.value, h.icon)}
            className="h-9 flex-1 rounded-lg border border-white/10 bg-ink-800 px-3 text-sm text-zinc-100 outline-none focus:border-teal/50"
            aria-label="Nom de l'habitude"
          />
          <button
            onClick={() => {
              if (confirm(`Supprimer « ${h.name} » et son historique ?`))
                removeHabit(h.id);
            }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-red-500/10 hover:text-red-300"
            aria-label={`Supprimer ${h.name}`}
          >
            <IconTrash width={17} height={17} />
          </button>
        </div>
      ))}

      {/* Ajout */}
      <div className="flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-2.5 py-2">
        <input
          value={newIcon}
          onChange={(e) => setNewIcon(e.target.value)}
          placeholder="✨"
          className="h-9 w-9 shrink-0 rounded-lg border border-white/10 bg-ink-800 text-center text-base"
          maxLength={2}
          aria-label="Emoji de la nouvelle habitude"
        />
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="Nouvelle habitude…"
          className="h-9 flex-1 rounded-lg border border-white/10 bg-ink-800 px-3 text-sm text-zinc-100 outline-none focus:border-teal/50"
        />
        <button
          onClick={submit}
          disabled={!newName.trim()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal text-ink-900 transition disabled:opacity-30"
          aria-label="Ajouter"
        >
          <IconPlus width={18} height={18} />
        </button>
      </div>
    </div>
  );
}
