import { useMemo } from 'react';
import {
  TAG_LABEL,
  getScheduleForDate,
  type BlockTag,
  type ScheduleBlock,
} from '../../config/schedule';
import { nowMinutes, toMinutes } from '../../lib/date';

// Teinte par type de bloc.
const TAG_COLOR: Record<BlockTag, string> = {
  reveil: 'text-amber-300',
  sport: 'text-orange-300',
  anglais: 'text-sky-300',
  planif: 'text-violet-300',
  travail: 'text-zinc-300',
  pause: 'text-lime-300',
  business: 'text-teal',
  bilan: 'text-fuchsia-300',
  dodo: 'text-indigo-300',
  repos: 'text-emerald-300',
  contenu: 'text-rose-300',
  projet: 'text-cyan-300',
};

interface Row extends ScheduleBlock {
  status: 'past' | 'current' | 'upcoming';
}

function buildRows(blocks: ScheduleBlock[], now: number): Row[] {
  // Bloc en cours = celui dont [start, end) contient l'heure, start le plus tardif.
  let currentIdx = -1;
  let bestStart = -1;
  blocks.forEach((b, i) => {
    const s = toMinutes(b.start);
    const e = b.end ? toMinutes(b.end) : 24 * 60;
    if (now >= s && now < e && s > bestStart) {
      bestStart = s;
      currentIdx = i;
    }
  });

  return blocks.map((b, i) => {
    const e = b.end ? toMinutes(b.end) : 24 * 60;
    let status: Row['status'] = 'upcoming';
    if (i === currentIdx) status = 'current';
    else if (e <= now) status = 'past';
    else if (toMinutes(b.start) <= now) status = 'past';
    return { ...b, status };
  });
}

export function ScheduleTimeline({ date }: { date: Date }) {
  const rows = useMemo(() => {
    const blocks = getScheduleForDate(date);
    // Si ce n'est pas aujourd'hui, pas de "bloc en cours".
    const isToday = new Date().toDateString() === date.toDateString();
    return buildRows(blocks, isToday ? nowMinutes() : -1);
  }, [date]);

  return (
    <ol className="space-y-1.5">
      {rows.map((row, i) => {
        const current = row.status === 'current';
        const past = row.status === 'past';
        return (
          <li
            key={`${row.start}-${i}`}
            className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
              current
                ? 'border-teal/40 bg-teal/10 shadow-glow-sm'
                : 'border-transparent bg-white/[0.03]'
            }`}
          >
            <div className="w-12 shrink-0 text-right">
              <span
                className={`text-xs font-semibold tabular-nums ${
                  current ? 'text-teal' : past ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                {row.start}
              </span>
            </div>
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                current
                  ? 'bg-teal shadow-glow-sm animate-ring-pulse'
                  : past
                    ? 'bg-zinc-700'
                    : 'bg-zinc-600'
              }`}
            />
            <div className="min-w-0 flex-1">
              <p
                className={`truncate text-sm font-medium ${
                  current
                    ? 'text-white'
                    : past
                      ? 'text-zinc-500 line-through decoration-zinc-700'
                      : 'text-zinc-200'
                }`}
              >
                {row.label}
              </p>
            </div>
            <span
              className={`chip shrink-0 !px-2 !py-0.5 ${TAG_COLOR[row.tag]} ${
                current ? '!border-teal/30' : ''
              }`}
            >
              {TAG_LABEL[row.tag]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
