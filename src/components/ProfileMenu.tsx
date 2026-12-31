import { useCallback, useRef, useState } from 'react'
import { useClickOutside } from '../hooks/useClickOutside'
import { useDashboardStore } from '../store/useDashboardStore'
import { RefreshIcon, TrashIcon, UserIcon } from './icons'

export default function ProfileMenu() {
  const categories = useDashboardStore((s) => s.categories)
  const reset = useDashboardStore((s) => s.reset)

  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, open, close)

  const all = categories.flatMap((c) => c.widgets)
  const visible = all.filter((w) => w.visible).length

  const handleReset = () => {
    if (window.confirm('Reset the dashboard to the default widgets?')) reset()
    setOpen(false)
  }

  const handleClearData = () => {
    if (!window.confirm('Clear all saved dashboard data and reload?')) return
    useDashboardStore.persist.clearStorage()
    window.location.reload()
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Profile menu"
        aria-expanded={open}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white ring-offset-2 hover:ring-2 hover:ring-brand/40"
      >
        <UserIcon className="h-4 w-4" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
              <UserIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">Guest User</p>
              <p className="text-xs text-slate-500">Security Analyst</p>
            </div>
          </div>

          <div className="border-b border-slate-100 px-4 py-3 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{visible}</span> of{' '}
            {all.length} widgets on dashboard · {categories.length} categories
          </div>

          <div className="py-1">
            <button
              type="button"
              onClick={handleReset}
              className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
            >
              <RefreshIcon className="h-4 w-4" /> Reset dashboard
            </button>
            <button
              type="button"
              onClick={handleClearData}
              className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
            >
              <TrashIcon className="h-4 w-4" /> Clear saved data
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
