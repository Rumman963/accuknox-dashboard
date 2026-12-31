import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useDashboardStore } from '../store/useDashboardStore'
import { matchesQuery } from '../utils'
import { CloseIcon, PlusIcon, SearchIcon } from './icons'

type Props = {
  initialCategoryId: string
  onClose: () => void
}

export default function AddWidgetDrawer({ initialCategoryId, onClose }: Props) {
  const categories = useDashboardStore((s) => s.categories)
  const addWidget = useDashboardStore((s) => s.addWidget)
  const applyVisibility = useDashboardStore((s) => s.applyVisibility)

  const [activeTab, setActiveTab] = useState(initialCategoryId)
  const [query, setQuery] = useState('')
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [draft, setDraft] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      categories.flatMap((c) => c.widgets.map((w) => [w.id, w.visible])),
    ),
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const activeCategory = categories.find((c) => c.id === activeTab) ?? categories[0]

  const rows = useMemo(() => {
    if (query.trim()) {
      return categories.flatMap((c) =>
        c.widgets
          .filter((w) => matchesQuery(w, query))
          .map((w) => ({ widget: w, category: c })),
      )
    }
    return activeCategory.widgets.map((w) => ({ widget: w, category: activeCategory }))
  }, [categories, activeCategory, query])

  const handleAdd = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Widget name is required')
      return
    }
    const exists = activeCategory.widgets.some(
      (w) => w.name.toLowerCase() === trimmed.toLowerCase(),
    )
    if (exists) {
      setError(`"${trimmed}" already exists in ${activeCategory.name}`)
      return
    }
    addWidget(activeCategory.id, trimmed, text.trim() || 'No description added.')
    setName('')
    setText('')
    setError('')
  }

  const handleConfirm = () => {
    applyVisibility(draft)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Add Widget"
        className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between bg-brand px-5 py-3 text-white">
          <h2 className="text-sm font-semibold">Add Widget</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded p-1 hover:bg-white/10"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-4 text-sm text-slate-600">
            Personalise your dashboard by adding the following widget
          </p>

          <label className="relative mb-4 block">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all widgets..."
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm outline-none focus:border-brand"
            />
          </label>

          {!query.trim() && (
            <nav className="mb-4 flex gap-1 border-b border-slate-200">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveTab(c.id)}
                  className={`-mb-px border-b-2 px-4 py-2 text-sm transition ${
                    c.id === activeCategory.id
                      ? 'border-brand font-semibold text-brand'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {c.shortName}
                </button>
              ))}
            </nav>
          )}

          <ul className="space-y-2">
            {rows.length === 0 && (
              <li className="py-6 text-center text-sm text-slate-500">
                No widgets found
              </li>
            )}
            {rows.map(({ widget, category }) => (
              <li key={widget.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={draft[widget.id] ?? widget.visible}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, [widget.id]: e.target.checked }))
                    }
                    className="h-4 w-4 accent-brand"
                  />
                  <span className="flex-1 text-slate-700">{widget.name}</span>
                  {query.trim() && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                      {category.shortName}
                    </span>
                  )}
                </label>
              </li>
            ))}
          </ul>

          {!query.trim() && (
            <form
              onSubmit={handleAdd}
              className="mt-6 rounded-xl border border-dashed border-slate-300 p-4"
            >
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Create a new widget in {activeCategory.name}
              </h3>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setError('')
                }}
                placeholder="Widget name"
                className="mb-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand"
              />
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Widget text"
                rows={3}
                className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand"
              />
              {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
              <button
                type="submit"
                className="mt-3 flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-sm text-white hover:opacity-90"
              >
                <PlusIcon className="h-4 w-4" />
                Add to {activeCategory.shortName}
              </button>
            </form>
          )}
        </div>

        <footer className="flex justify-end gap-3 border-t border-slate-200 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-brand px-4 py-1.5 text-sm text-brand hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-lg bg-brand px-4 py-1.5 text-sm text-white hover:opacity-90"
          >
            Confirm
          </button>
        </footer>
      </aside>
    </div>
  )
}
