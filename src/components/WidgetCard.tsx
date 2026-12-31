import type { Widget } from '../types'
import DonutChart from './charts/DonutChart'
import StackedBar from './charts/StackedBar'
import { ChartIcon, CloseIcon } from './icons'

type Props = {
  widget: Widget
  onRemove: () => void
}

function WidgetBody({ widget }: { widget: Widget }) {
  if (widget.type === 'donut' && widget.segments) {
    return <DonutChart segments={widget.segments} totalLabel={widget.totalLabel} />
  }
  if (widget.type === 'bar' && widget.segments) {
    return (
      <StackedBar
        segments={widget.segments}
        total={widget.total}
        totalLabel={widget.totalLabel}
      />
    )
  }
  if (widget.type === 'text' && widget.text) {
    return <p className="text-sm leading-relaxed text-slate-600">{widget.text}</p>
  }
  return (
    <div className="flex flex-col items-center gap-2 text-slate-400">
      <ChartIcon className="h-10 w-10" />
      <span className="text-xs text-slate-500">No Graph data available!</span>
    </div>
  )
}

export default function WidgetCard({ widget, onRemove }: Props) {
  return (
    <article className="group relative flex h-56 flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
      <header className="mb-3 flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-800">{widget.name}</h3>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${widget.name}`}
          title="Remove widget"
          className="rounded-md p-1 text-slate-400 opacity-60 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <div className="w-full">
          <WidgetBody widget={widget} />
        </div>
      </div>
    </article>
  )
}
