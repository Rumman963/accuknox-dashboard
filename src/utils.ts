import type { Widget } from './types'

export const matchesQuery = (widget: Widget, query: string) =>
  `${widget.name} ${widget.text ?? ''}`.toLowerCase().includes(query.trim().toLowerCase())

export const timeAgo = (time: number, now = Date.now()) => {
  const seconds = Math.max(0, Math.round((now - time) / 1000))
  if (seconds < 60) return 'just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} hr ago`
  return new Date(time).toLocaleDateString()
}
