interface ProgressRingProps {
  /** Valeur entre 0 et 1. */
  value: number;
  size?: number;
  stroke?: number;
  /** Contenu central (ex: "83%"). Si absent, affiche le pourcentage. */
  label?: string;
  sublabel?: string;
}

export function ProgressRing({
  value,
  size = 128,
  stroke = 12,
  label,
  sublabel,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped);
  const pct = Math.round(clamped * 100);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#2dd4bf"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)',
            filter: 'drop-shadow(0 0 6px rgba(45,212,191,0.6))',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tabular-nums text-white">
          {label ?? `${pct}%`}
        </span>
        {sublabel && (
          <span className="mt-0.5 text-[11px] font-medium text-zinc-500">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
