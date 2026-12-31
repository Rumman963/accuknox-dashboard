import { useDashboardStore } from '../store/useDashboardStore'
import { CloseIcon, SearchIcon } from './icons'
import NotificationMenu from './NotificationMenu'
import ProfileMenu from './ProfileMenu'

export default function Header() {
  const search = useDashboardStore((s) => s.search)
  const setSearch = useDashboardStore((s) => s.setSearch)

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <nav className="text-sm text-slate-400">
        Home <span className="mx-1">›</span>
        <span className="font-semibold text-brand">Dashboard V2</span>
      </nav>

      <label className="relative order-last w-full sm:order-none sm:ml-auto sm:w-auto sm:max-w-md sm:flex-1">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search anything..."
          aria-label="Search widgets"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-8 pl-9 text-sm outline-none focus:border-brand focus:bg-white"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </label>

      <div className="ml-auto flex items-center gap-3 sm:ml-0">
        <NotificationMenu />
        <ProfileMenu />
      </div>
    </header>
  )
}
