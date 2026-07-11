export type EventStatus = 'active' | 'sold_out' | 'draft'

export type SortField = 'name' | 'ticketsSold' | 'revenue'
export type SortDirection = 'asc' | 'desc'

export interface EventRecord {
  id: string
  name: string
  venue: string
  date: string
  ticketsSold: number
  totalTickets: number
  revenue: number
  status: EventStatus
}

export interface DashboardMetrics {
  totalRevenue: number
  ticketsSold: number
  activeEvents: number
  avgOccupancy: number
}

export interface ActivityItem {
  id: string
  message: string
  timestamp: string
  type: 'sale' | 'alert' | 'update'
}

export interface EventsQueryParams {
  search?: string
  status?: EventStatus | 'all'
  sortBy?: SortField
  sortDir?: SortDirection
}

export interface EventsResult {
  data: EventRecord[]
  total: number
}

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}
