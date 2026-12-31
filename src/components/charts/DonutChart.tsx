import type { Segment } from '../../types'

type Props = {
  segments: Segment[]
  totalLabel?: string
}

const SIZE = 120
const STROKE = 18
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function DonutChart({ segments, totalLabel = 'Total' }: Props) {
  const total = segments.reduce((sum, s) => sum + s.value, 0)
  const arcs = segments.map((s, i) => {
    const length = total > 0 ? (s.value / total) * CIRCUMFERENCE : 0
    const start = segments
      .slice(0, i)
      .reduce(
        (acc, prev) => acc + (total > 0 ? (prev.value / total) * CIRCUMFERENCE : 0),
        0,
      )
    return { ...s, length, start }
  })

  return (
    <div className="flex items-center gap-6">
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="shrink-0"
        role="img"
        aria-label={`${total} ${totalLabel}`}
      >
        <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#eef2f7"
            strokeWidth={STROKE}
          />
          {arcs.map((a) => (
            <circle
              key={a.label}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke={a.color}
              strokeWidth={STROKE}
              strokeDasharray={`${a.length} ${CIRCUMFERENCE - a.length}`}
              strokeDashoffset={-a.start}
            >
              <title>{`${a.label}: ${a.value}`}</title>
            </circle>
          ))}
        </g>
        <g>
          <text
            x="50%"
            y="47%"
            textAnchor="middle"
            className="fill-slate-800 text-[17px] font-semibold"
          >
            {total.toLocaleString()}
          </text>
          <text
            x="50%"
            y="62%"
            textAnchor="middle"
            className="fill-slate-500 text-[10px]"
          >
            {totalLabel}
          </text>
        </g>
      </svg>

      <ul className="space-y-1.5 text-xs text-slate-600">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: s.color }}
            />
            {s.label} ({s.value.toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  )
}
