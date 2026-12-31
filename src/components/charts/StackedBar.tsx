import type { Segment } from '../../types'

type Props = {
  segments: Segment[]
  total?: number
  totalLabel?: string
}

export default function StackedBar({ segments, total, totalLabel }: Props) {
  const sum = segments.reduce((acc, s) => acc + s.value, 0)
  const shownTotal = total ?? sum

  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <p className="text-sm text-slate-600">
        <span className="mr-1 text-lg font-semibold text-slate-800">
          {shownTotal.toLocaleString()}
        </span>
        {totalLabel}
      </p>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
        {sum > 0 &&
          segments.map((s) => (
            <div
              key={s.label}
              title={`${s.label}: ${s.value}`}
              style={{ width: `${(s.value / sum) * 100}%`, backgroundColor: s.color }}
            />
          ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-600">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: s.color }}
            />
            {s.label} ({s.value.toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  )
}
