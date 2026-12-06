import type { ReactNode } from 'react';

export const AXIS = {
  stroke: 'rgba(255,255,255,0.12)',
  tick: { fill: '#71717a', fontSize: 11 },
};

export const GRID_STROKE = 'rgba(255,255,255,0.06)';

interface TooltipRow {
  name?: string;
  value?: number | string;
  color?: string;
}

interface TooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: TooltipRow[];
  format?: (v: number) => string;
}

/** Infobulle sombre partagée. */
export function DarkTooltip({ active, label, payload, format }: TooltipProps): ReactNode {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-ink-800/95 px-3 py-2 text-xs shadow-card backdrop-blur">
      {label != null && (
        <p className="mb-1 font-semibold text-zinc-300">{label}</p>
      )}
      {payload.map((row, i) => (
        <p key={i} className="flex items-center gap-2 tabular-nums text-zinc-200">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: row.color }}
          />
          {row.name} :{' '}
          <span className="font-semibold">
            {typeof row.value === 'number' && format
              ? format(row.value)
              : row.value}
          </span>
        </p>
      ))}
    </div>
  );
}
