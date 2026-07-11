import type {
  ActivityItem,
  DashboardMetrics,
  EventRecord,
  EventStatus,
  EventsQueryParams,
  EventsResult,
  SortDirection,
  SortField,
} from '../types/event'

function randomDelay(): Promise<void> {
  const ms = 500 + Math.random() * 700
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const ALL_EVENTS: EventRecord[] = [
  {
    id: 'evt-001',
    name: 'Summer Music Festival',
    venue: 'Grand Arena',
    date: '2026-07-18',
    ticketsSold: 4820,
    totalTickets: 5000,
    revenue: 241_000,
    status: 'active',
  },
  {
    id: 'evt-002',
    name: 'Global Tech Summit 2026',
    venue: 'Metro Hall',
    date: '2026-08-22',
    ticketsSold: 1200,
    totalTickets: 3000,
    revenue: 360_000,
    status: 'active',
  },
  {
    id: 'evt-003',
    name: 'Premier Comedy Night',
    venue: 'Skyline Theater',
    date: '2026-09-05',
    ticketsSold: 850,
    totalTickets: 850,
    revenue: 59_500,
    status: 'sold_out',
  },
  {
    id: 'evt-004',
    name: 'Autumn Art Expo',
    venue: 'Riverside Pavilion',
    date: '2026-10-12',
    ticketsSold: 0,
    totalTickets: 1500,
    revenue: 0,
    status: 'draft',
  },
  {
    id: 'evt-005',
    name: 'Charity Gala Evening',
    venue: 'Crystal Ballroom',
    date: '2026-07-25',
    ticketsSold: 420,
    totalTickets: 600,
    revenue: 126_000,
    status: 'active',
  },
  {
    id: 'evt-006',
    name: 'Regional Sports Gala',
    venue: 'Oakwood Stadium',
    date: '2026-08-09',
    ticketsSold: 8750,
    totalTickets: 8750,
    revenue: 437_500,
    status: 'sold_out',
  },
  {
    id: 'evt-007',
    name: 'Winter Film Premiere',
    venue: 'Skyline Theater',
    date: '2026-11-20',
    ticketsSold: 0,
    totalTickets: 400,
    revenue: 0,
    status: 'draft',
  },
  {
    id: 'evt-008',
    name: 'Food & Wine Fair',
    venue: 'Harbor Convention Center',
    date: '2026-08-30',
    ticketsSold: 2100,
    totalTickets: 4000,
    revenue: 157_500,
    status: 'active',
  },
  {
    id: 'evt-009',
    name: 'Live Concert Series',
    venue: 'Grand Arena',
    date: '2026-09-14',
    ticketsSold: 6200,
    totalTickets: 6200,
    revenue: 496_000,
    status: 'sold_out',
  },
  {
    id: 'evt-010',
    name: 'Annual Developer Conference',
    venue: 'Summit Expo Hall',
    date: '2026-10-03',
    ticketsSold: 980,
    totalTickets: 2500,
    revenue: 294_000,
    status: 'active',
  },
  {
    id: 'evt-011',
    name: 'Spring Jazz Showcase',
    venue: 'Crystal Ballroom',
    date: '2026-07-11',
    ticketsSold: 310,
    totalTickets: 500,
    revenue: 46_500,
    status: 'active',
  },
  {
    id: 'evt-012',
    name: 'Exclusive Product Launch',
    venue: 'Metro Hall',
    date: '2026-11-08',
    ticketsSold: 0,
    totalTickets: 800,
    revenue: 0,
    status: 'draft',
  },
  {
    id: 'evt-013',
    name: 'Harbor Marathon Expo',
    venue: 'Harbor Convention Center',
    date: '2026-08-16',
    ticketsSold: 3400,
    totalTickets: 5000,
    revenue: 102_000,
    status: 'active',
  },
  {
    id: 'evt-014',
    name: 'Riverside Poetry Slam',
    venue: 'Riverside Pavilion',
    date: '2026-09-28',
    ticketsSold: 180,
    totalTickets: 180,
    revenue: 7_200,
    status: 'sold_out',
  },
  {
    id: 'evt-015',
    name: 'Oakwood Derby Finals',
    venue: 'Oakwood Stadium',
    date: '2026-10-19',
    ticketsSold: 5400,
    totalTickets: 10000,
    revenue: 810_000,
    status: 'active',
  },
  {
    id: 'evt-016',
    name: 'Summit Leadership Forum',
    venue: 'Summit Expo Hall',
    date: '2026-12-05',
    ticketsSold: 0,
    totalTickets: 1200,
    revenue: 0,
    status: 'draft',
  },
  {
    id: 'evt-017',
    name: 'Night Market Festival',
    venue: 'Riverside Pavilion',
    date: '2026-08-02',
    ticketsSold: 1650,
    totalTickets: 3000,
    revenue: 49_500,
    status: 'active',
  },
  {
    id: 'evt-018',
    name: 'Classic Rock Reunion',
    venue: 'Grand Arena',
    date: '2026-09-21',
    ticketsSold: 7100,
    totalTickets: 7100,
    revenue: 568_000,
    status: 'sold_out',
  },
  {
    id: 'evt-019',
    name: 'Wellness & Yoga Retreat',
    venue: 'Crystal Ballroom',
    date: '2026-10-26',
    ticketsSold: 95,
    totalTickets: 200,
    revenue: 19_000,
    status: 'active',
  },
  {
    id: 'evt-020',
    name: 'Metro Startup Pitch Night',
    venue: 'Metro Hall',
    date: '2026-11-15',
    ticketsSold: 240,
    totalTickets: 350,
    revenue: 36_000,
    status: 'active',
  },
]

let simulateError = false

export function setSimulateError(value: boolean): void {
  simulateError = value
}

async function withLatency<T>(fn: () => T): Promise<T> {
  await randomDelay()
  if (simulateError) {
    throw new Error('Unable to reach the analytics service. Please try again.')
  }
  return fn()
}

function filterAndSortEvents(params: EventsQueryParams): EventRecord[] {
  const { search = '', status = 'all', sortBy, sortDir = 'asc' } = params

  const query = search.trim().toLowerCase()

  let filtered = ALL_EVENTS

  if (status !== 'all') {
    filtered = filtered.filter((e) => e.status === status)
  }

  if (query) {
    filtered = filtered.filter(
      (e) =>
        e.name.toLowerCase().includes(query) ||
        e.venue.toLowerCase().includes(query),
    )
  }

  if (!sortBy) {
    return filtered
  }

  const direction = sortDir === 'desc' ? -1 : 1

  return [...filtered].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name) * direction
    }
    if (sortBy === 'ticketsSold') {
      return (a.ticketsSold - b.ticketsSold) * direction
    }
    return (a.revenue - b.revenue) * direction
  })
}

export async function fetchDashboardMetrics(): Promise<DashboardMetrics> {
  return withLatency(() => {
    const active = ALL_EVENTS.filter((e) => e.status === 'active')
    const totalRevenue = ALL_EVENTS.reduce((sum, e) => sum + e.revenue, 0)
    const ticketsSold = ALL_EVENTS.reduce((sum, e) => sum + e.ticketsSold, 0)
    const totalCapacity = active.reduce((sum, e) => sum + e.totalTickets, 0)
    const soldInActive = active.reduce((sum, e) => sum + e.ticketsSold, 0)
    const avgOccupancy =
      totalCapacity > 0 ? Math.round((soldInActive / totalCapacity) * 100) : 0

    return {
      totalRevenue,
      ticketsSold,
      activeEvents: active.length,
      avgOccupancy,
    }
  })
}

export async function fetchActivityFeed(): Promise<ActivityItem[]> {
  return withLatency(() => {
    const now = Date.now()
    return [
      {
        id: 'act-1',
        message: '42 tickets sold for Summer Music Festival in the last 5 minutes',
        timestamp: new Date(now - 2 * 60_000).toISOString(),
        type: 'sale',
      },
      {
        id: 'act-2',
        message: 'Metro Hall reached 90% capacity for Global Tech Summit 2026',
        timestamp: new Date(now - 8 * 60_000).toISOString(),
        type: 'alert',
      },
      {
        id: 'act-3',
        message: 'New event "Premier Comedy Night" published as Active',
        timestamp: new Date(now - 15 * 60_000).toISOString(),
        type: 'update',
      },
      {
        id: 'act-4',
        message: 'Oakwood Stadium sold out for Regional Sports Gala',
        timestamp: new Date(now - 22 * 60_000).toISOString(),
        type: 'sale',
      },
      {
        id: 'act-5',
        message: 'Revenue milestone: $3.4M total across active events',
        timestamp: new Date(now - 35 * 60_000).toISOString(),
        type: 'update',
      },
      {
        id: 'act-6',
        message: '18 tickets sold for Charity Gala Evening',
        timestamp: new Date(now - 48 * 60_000).toISOString(),
        type: 'sale',
      },
    ]
  })
}

export async function fetchEvents(params: EventsQueryParams): Promise<EventsResult> {
  return withLatency(() => {
    const data = filterAndSortEvents(params)
    return { data, total: data.length }
  })
}

export type { EventStatus, SortField, SortDirection }
