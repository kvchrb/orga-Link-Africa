import { useEffect, useRef, useState } from 'react';
import { useStore } from '../../store/store';
import { todayKey } from '../../lib/date';

const MAX = 280;

export function DailyJournal() {
  const { journal, setJournalEntry } = useStore();
  const today = todayKey();
  const [text, setText] = useState(journal[today] ?? '');
  const [saved, setSaved] = useState(false);
  const timer = useRef<number | null>(null);

  // Si la donnée change ailleurs (import, autre onglet), on resynchronise.
  useEffect(() => {
    setText(journal[today] ?? '');
  }, [journal, today]);

  const onChange = (value: string) => {
    const v = value.slice(0, MAX);
    setText(v);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setJournalEntry(today, v);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1200);
    }, 400);
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder="Comment s'est passée ta journée ? (une ligne suffit)"
        className="input resize-none"
      />
      <div className="mt-1 flex items-center justify-between px-1">
        <span
          className={`text-[11px] font-medium transition ${
            saved ? 'text-teal' : 'text-transparent'
          }`}
        >
          ✓ Enregistré
        </span>
        <span className="text-[11px] tabular-nums text-zinc-600">
          {text.length}/{MAX}
        </span>
      </div>
    </div>
  );
}
