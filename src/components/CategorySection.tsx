import { useDashboardStore } from '../store/useDashboardStore'
import type { Category } from '../types'
import { matchesQuery } from '../utils'
import WidgetCard from './WidgetCard'
import { PlusIcon } from './icons'

type Props = {
  category: Category
  query: string
  onAddClick: (categoryId: string) => void
}

export default function CategorySection({ category, query, onAddClick }: Props) {
  const removeWidget = useDashboardStore((s) => s.removeWidget)

  const visible = category.widgets.filter((w) => w.visible)
  const shown = query ? visible.filter((w) => matchesQuery(w, query)) : visible

  if (query && shown.length === 0) return null

  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-bold text-slate-800">{category.name}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((w) => (
          <WidgetCard
            key={w.id}
            widget={w}
            onRemove={() => removeWidget(category.id, w.id)}
          />
        ))}

        {!query && (
          <div className="flex h-56 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70">
            <button
              type="button"
              onClick={() => onAddClick(category.id)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 transition hover:border-brand hover:text-brand"
            >
              <PlusIcon className="h-4 w-4" />
              Add Widget
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
