import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useStore } from '../../store/store';
import { monthlyBudgetSeries } from '../../lib/compute';
import { MONTH_SHORT } from '../../config/goals';
import { formatFcfa, formatFcfaCompact } from '../../lib/format';
import { AXIS, DarkTooltip, GRID_STROKE } from './chartTheme';

export function IncomeExpenseChart({ year }: { year: number }) {
  const { budget } = useStore();
  const data = useMemo(
    () => monthlyBudgetSeries(budget, year, MONTH_SHORT),
    [budget, year],
  );

  return (
    <div className="card">
      <p className="mb-3 text-sm font-bold text-white">
        Revenus vs dépenses par mois
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: 2, bottom: 0 }}>
          <CartesianGrid stroke={GRID_STROKE} vertical={false} />
          <XAxis dataKey="label" stroke={AXIS.stroke} tick={AXIS.tick} tickLine={false} interval="preserveStartEnd" minTickGap={8} />
          <YAxis
            stroke={AXIS.stroke}
            tick={AXIS.tick}
            tickLine={false}
            width={42}
            tickFormatter={(v) => formatFcfaCompact(v)}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            content={({ active, label, payload }) => (
              <DarkTooltip
                active={active}
                label={label}
                payload={payload?.map((p) => ({
                  name: p.name === 'revenu' ? 'Revenus' : 'Dépenses',
                  value: formatFcfa(Number(p.value)),
                  color: p.color,
                }))}
              />
            )}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 11, color: '#a1a1aa' }}
            formatter={(v) => (v === 'revenu' ? 'Revenus' : 'Dépenses')}
          />
          <Bar dataKey="revenu" fill="#2dd4bf" radius={[4, 4, 0, 0]} maxBarSize={18} />
          <Bar dataKey="depense" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
