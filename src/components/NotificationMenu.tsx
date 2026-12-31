import { useCallback, useRef, useState } from 'react'
import { useClickOutside } from '../hooks/useClickOutside'
import { useDashboardStore } from '../store/useDashboardStore'
import { timeAgo } from '../utils'
import { BellIcon } from './icons'

export default function NotificationMenu() {
  const notifications = useDashboardStore((s) => s.notifications)
  const markAllRead = useDashboardStore((s) => s.markAllRead)
  const clearNotifications = useDashboardStore((s) => s.clearNotifications)

  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, open, close)

  const unread = notifications.filter((n) => !n.read).length

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
        aria-expanded={open}
        className="relative rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
      >
        <BellIcon className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold text-white">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <h3 className="text-sm font-semibold text-slate-800">Notifications</h3>
            {notifications.length > 0 && (
              <div className="flex gap-3 text-xs">
                {unread > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-brand hover:underline"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearNotifications}
                  className="text-slate-500 hover:text-red-600"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              No notifications yet. Add or remove a widget to see activity here.
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={`flex gap-3 border-b border-slate-50 px-4 py-3 text-sm last:border-0 ${
                    n.read ? 'bg-white' : 'bg-indigo-50/60'
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      n.read ? 'bg-slate-300' : 'bg-brand'
                    }`}
                  />
                  <div>
                    <p className="text-slate-700">{n.message}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{timeAgo(n.time)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
