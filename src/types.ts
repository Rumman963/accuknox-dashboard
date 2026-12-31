export type Segment = {
  label: string
  value: number
  color: string
}

export type WidgetType = 'donut' | 'bar' | 'empty' | 'text'

export type Widget = {
  id: string
  name: string
  type: WidgetType
  visible: boolean
  text?: string
  totalLabel?: string
  total?: number
  segments?: Segment[]
}

export type Category = {
  id: string
  name: string
  shortName: string
  widgets: Widget[]
}

export type DashboardConfig = {
  title: string
  categories: Category[]
}

export type AppNotification = {
  id: string
  message: string
  time: number
  read: boolean
}
