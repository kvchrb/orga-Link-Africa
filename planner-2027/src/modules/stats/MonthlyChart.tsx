import { useMemo } from 'react';
import {
  CartesianGrid,
  ComposedChart,
  Line,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useStore } from '../../store/store';
import { monthHabitAverage, monthSummary } from '../../lib/compute';
import { MONTH_SHORT } from '../../config/goals';
import { formatFcfaCompact } from '../../lib/format';
import { AXIS, DarkTooltip, GRID_STROKE } from './chartTheme';

export function MonthlyChart({ year }: { year: number }) {
  const { habits, budget } = useStore();

  const data = useMemo(
    () =>
      Array.from({ length: 12 }, (_, m) => ({
        label: MONTH_SHORT[m],
        habitudes: Math.round(
          monthHabitAverage(habits.log, habits.habits, year, m) * 100,
        ),
        epargne: monthSummary(budget, year, m).epargne,
      })),
    [habits, budget, year],
  );

  return (
    <div className="card">
      <p className="mb-3 text-sm font-bold text-white">
        Habitudes &amp; épargne par mois
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={data} margin={{ top: 4, right: 2, left: 2, bottom: 0 }}>
          <CartesianGrid stroke={GRID_STROKE} vertical={false} />
          <XAxis dataKey="label" stroke={AXIS.stroke} tick={AXIS.tick} tickLine={false} interval="preserveStartEnd" minTickGap={8} />
          <YAxis
            yAxisId="pct"
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            stroke={AXIS.stroke}
            tick={AXIS.tick}
            tickLine={false}
            width={38}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            yAxisId="fcfa"
            orientation="right"
            stroke={AXIS.stroke}
            tick={AXIS.tick}
            tickLine={false}
            width={42}
            tickFormatter={(v) => formatFcfaCompact(v)}
          />
          <Tooltip
            content={({ active, label, payload }) => (
              <DarkTooltip
                active={active}
                label={label}
                payload={payload?.map((p) => ({
                  name: p.name === 'habitudes' ? 'Habitudes' : 'Épargne',
                  value:
                    p.name === 'habitudes'
                      ? `${p.value}%`
                      : formatFcfaCompact(Number(p.value)),
                  color: p.color,
                }))}
              />
            )}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 11, color: '#a1a1aa' }}
            formatter={(v) => (v === 'habitudes' ? 'Habitudes (%)' : 'Épargne')}
          />
          <Line
            yAxisId="pct"
            type="monotone"
            dataKey="habitudes"
            stroke="#2dd4bf"
            strokeWidth={2.5}
            dot={{ r: 2.5, fill: '#2dd4bf' }}
            activeDot={{ r: 4 }}
          />
          <Line
            yAxisId="fcfa"
            type="monotone"
            dataKey="epargne"
            stroke="#7dd3fc"
            strokeWidth={2}
            strokeDasharray="4 3"
            dot={{ r: 2, fill: '#7dd3fc' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
