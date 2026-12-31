import { useState } from 'react'
import AddWidgetDrawer from './components/AddWidgetDrawer'
import CategorySection from './components/CategorySection'
import Header from './components/Header'
import { ClockIcon, PlusIcon, RefreshIcon } from './components/icons'
import { useDashboardStore } from './store/useDashboardStore'
import { matchesQuery } from './utils'

export default function App() {
  const title = useDashboardStore((s) => s.title)
  const categories = useDashboardStore((s) => s.categories)
  const search = useDashboardStore((s) => s.search)
  const reset = useDashboardStore((s) => s.reset)

  const [drawerCategory, setDrawerCategory] = useState<string | null>(null)
  const [range, setRange] = useState('2d')

  const query = search.trim()
  const hasResults =
    !query ||
    categories.some((c) => c.widgets.some((w) => w.visible && matchesQuery(w, query)))

  const handleReset = () => {
    if (window.confirm('Reset the dashboard to the default widgets?')) reset()
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-lg font-bold text-slate-900">{title}</h1>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerCategory(categories[0]?.id ?? null)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-brand hover:text-brand"
            >
              Add Widget <PlusIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset dashboard"
              title="Reset dashboard"
              className="rounded-lg border border-slate-300 bg-white p-2 text-slate-600 hover:border-brand hover:text-brand"
            >
              <RefreshIcon className="h-4 w-4" />
            </button>
            <label className="flex items-center gap-2 rounded-lg border border-brand bg-white px-3 py-1.5 text-sm text-brand">
              <ClockIcon className="h-4 w-4" />
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                aria-label="Time range"
                className="bg-transparent font-medium outline-none"
              >
                <option value="2d">Last 2 days</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
            </label>
          </div>
        </div>

        {query && (
          <p className="mb-4 text-sm text-slate-500">
            Showing widgets matching{' '}
            <span className="font-semibold text-slate-700">"{query}"</span>
          </p>
        )}

        {hasResults ? (
          categories.map((c) => (
            <CategorySection
              key={c.id}
              category={c}
              query={query}
              onAddClick={setDrawerCategory}
            />
          ))
        ) : (
          <div className="rounded-2xl bg-white py-16 text-center text-sm text-slate-500 ring-1 ring-slate-200/70">
            No widgets match "{query}".
          </div>
        )}
      </main>

      {drawerCategory && (
        <AddWidgetDrawer
          initialCategoryId={drawerCategory}
          onClose={() => setDrawerCategory(null)}
        />
      )}
    </div>
  )
}
