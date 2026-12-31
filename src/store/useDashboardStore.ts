import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import initialConfig from '../data/dashboard.json'
import type { AppNotification, Category, DashboardConfig } from '../types'

const defaults = initialConfig as DashboardConfig
const MAX_NOTIFICATIONS = 30

type DashboardState = {
  title: string
  categories: Category[]
  search: string
  notifications: AppNotification[]
  setSearch: (value: string) => void
  addWidget: (categoryId: string, name: string, text: string) => void
  removeWidget: (categoryId: string, widgetId: string) => void
  applyVisibility: (visibility: Record<string, boolean>) => void
  reset: () => void
  markAllRead: () => void
  clearNotifications: () => void
}

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

const notify = (list: AppNotification[], message: string): AppNotification[] =>
  [{ id: newId(), message, time: Date.now(), read: false }, ...list].slice(
    0,
    MAX_NOTIFICATIONS,
  )

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      title: defaults.title,
      categories: structuredClone(defaults.categories),
      search: '',
      notifications: [],

      setSearch: (value) => set({ search: value }),

      addWidget: (categoryId, name, text) =>
        set((state) => {
          const category = state.categories.find((c) => c.id === categoryId)
          return {
            categories: state.categories.map((c) =>
              c.id !== categoryId
                ? c
                : {
                    ...c,
                    widgets: [
                      ...c.widgets,
                      { id: newId(), name, text, type: 'text', visible: true },
                    ],
                  },
            ),
            notifications: notify(
              state.notifications,
              `"${name}" added to ${category?.name ?? 'dashboard'}`,
            ),
          }
        }),

      removeWidget: (categoryId, widgetId) =>
        set((state) => {
          const category = state.categories.find((c) => c.id === categoryId)
          const widget = category?.widgets.find((w) => w.id === widgetId)
          return {
            categories: state.categories.map((c) =>
              c.id !== categoryId
                ? c
                : {
                    ...c,
                    widgets: c.widgets.map((w) =>
                      w.id === widgetId ? { ...w, visible: false } : w,
                    ),
                  },
            ),
            notifications: widget
              ? notify(
                  state.notifications,
                  `"${widget.name}" removed from ${category?.name}`,
                )
              : state.notifications,
          }
        }),

      applyVisibility: (visibility) =>
        set((state) => {
          let shown = 0
          let hidden = 0
          const categories = state.categories.map((c) => ({
            ...c,
            widgets: c.widgets.map((w) => {
              if (!(w.id in visibility) || visibility[w.id] === w.visible) return w
              if (visibility[w.id]) shown += 1
              else hidden += 1
              return { ...w, visible: visibility[w.id] }
            }),
          }))
          if (shown === 0 && hidden === 0) return {}

          const parts = []
          if (shown) parts.push(`${shown} widget${shown > 1 ? 's' : ''} shown`)
          if (hidden) parts.push(`${hidden} widget${hidden > 1 ? 's' : ''} hidden`)
          return {
            categories,
            notifications: notify(
              state.notifications,
              `Dashboard updated: ${parts.join(', ')}`,
            ),
          }
        }),

      reset: () =>
        set((state) => ({
          categories: structuredClone(defaults.categories),
          search: '',
          notifications: notify(
            state.notifications,
            'Dashboard reset to default widgets',
          ),
        })),

      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'cnapp-dashboard',
      version: 1,
      partialize: (state) => ({
        categories: state.categories,
        notifications: state.notifications,
      }),
    },
  ),
)
