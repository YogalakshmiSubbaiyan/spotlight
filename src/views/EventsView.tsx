import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EventRowCells } from '../components/events/EventRowCells'
import { SortableHeader, StaticHeader } from '../components/events/SortableHeader'
import { StatusFilterPills } from '../components/events/StatusFilterPills'
import { Modal, useModalTrigger } from '../components/ui/Modal'
import { EmptyState, ErrorState } from '../components/ui/StateViews'
import { TableSkeleton } from '../components/ui/Skeleton'
import { useDebounce } from '../hooks/useDebounce'
import { fetchEvents } from '../services/mockApi'
import type { EventRecord, EventStatus, SortDirection, SortField } from '../types/event'
import { formatCurrency, formatDate, statusLabel } from '../utils/format'

type StatusFilter = EventStatus | 'all'

function parseStatus(value: string | null): StatusFilter {
  if (value === 'active' || value === 'sold_out' || value === 'draft') return value
  return 'all'
}

function parseSortField(value: string | null): SortField | null {
  if (value === 'name' || value === 'ticketsSold' || value === 'revenue') return value
  return null
}

function parseSortDir(value: string | null): SortDirection {
  return value === 'desc' ? 'desc' : 'asc'
}

export function EventsView() {
  const [searchParams, setSearchParams] = useSearchParams()
  const modalTriggerRef = useModalTrigger()

  const urlSearch = searchParams.get('q') ?? ''
  const urlStatus = parseStatus(searchParams.get('status'))
  const urlSortBy = parseSortField(searchParams.get('sortBy'))
  const urlSortDir = parseSortDir(searchParams.get('sortDir'))

  const [searchInput, setSearchInput] = useState(urlSearch)
  const debouncedSearch = useDebounce(searchInput, 300)

  const [events, setEvents] = useState<EventRecord[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<EventRecord | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(updates)) {
            if (value === null || value === '') {
              next.delete(key)
            } else {
              next.set(key, value)
            }
          }
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  useEffect(() => {
    if (debouncedSearch !== urlSearch) {
      updateParams({ q: debouncedSearch || null })
    }
  }, [debouncedSearch, urlSearch, updateParams])

  useEffect(() => {
    setSearchInput(urlSearch)
  }, [urlSearch])

  const loadEvents = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await fetchEvents({
        search: urlSearch,
        status: urlStatus,
        ...(urlSortBy ? { sortBy: urlSortBy, sortDir: urlSortDir } : {}),
      })
      setEvents(result.data)
      setTotal(result.total)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events')
      setEvents([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [urlSearch, urlStatus, urlSortBy, urlSortDir])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  const handleStatusChange = (status: StatusFilter) => {
    updateParams({ status: status === 'all' ? null : status })
  }

  const handleSort = (field: SortField) => {
    if (urlSortBy === field) {
      updateParams({ sortDir: urlSortDir === 'asc' ? 'desc' : 'asc' })
    } else {
      updateParams({ sortBy: field, sortDir: 'asc' })
    }
  }

  const resetFilters = () => {
    setSearchInput('')
    setSearchParams({}, { replace: true })
  }

  const openEventModal = (event: EventRecord) => {
    setSelectedEvent(event)
    setModalOpen(true)
  }

  const hasActiveFilters = urlSearch !== '' || urlStatus !== 'all' || urlSortBy !== null

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-text">Manage Events</h2>
        <p className="mt-1 text-sm text-text-muted">
          {loading
            ? 'Loading events…'
            : `${total} event${total !== 1 ? 's' : ''} found`}
        </p>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-surface p-4 shadow-sm">
        <div>
          <label htmlFor="event-search" className="mb-1.5 block text-sm font-medium text-text">
            Search events
          </label>
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              id="event-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Filter by event name or venue…"
              className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text shadow-sm transition placeholder:text-text-muted focus:border-spotlight-500 focus:outline-none focus:ring-2 focus:ring-spotlight-500/20"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-text">Status</p>
          <StatusFilterPills value={urlStatus} onChange={handleStatusChange} />
        </div>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={loadEvents} />
      ) : loading ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-sm">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-border bg-slate-50">
                <StaticHeader label="Event Name" />
                <StaticHeader label="Venue" />
                <StaticHeader label="Date" />
                <StaticHeader label="Tickets Sold" />
                <StaticHeader label="Revenue" />
                <StaticHeader label="Status" />
              </tr>
            </thead>
            <tbody>
              <TableSkeleton rows={8} columns={6} />
            </tbody>
          </table>
        </div>
      ) : events.length === 0 ? (
        <EmptyState
          query={urlSearch}
          onReset={hasActiveFilters ? resetFilters : undefined}
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-sm">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-border bg-slate-50">
                <SortableHeader
                  label="Event Name"
                  field="name"
                  activeField={urlSortBy}
                  direction={urlSortDir}
                  onSort={handleSort}
                />
                <StaticHeader label="Venue" />
                <StaticHeader label="Date" />
                <SortableHeader
                  label="Tickets Sold"
                  field="ticketsSold"
                  activeField={urlSortBy}
                  direction={urlSortDir}
                  onSort={handleSort}
                />
                <SortableHeader
                  label="Revenue"
                  field="revenue"
                  activeField={urlSortBy}
                  direction={urlSortDir}
                  onSort={handleSort}
                />
                <StaticHeader label="Status" />
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="cursor-pointer border-b border-border transition last:border-0 hover:bg-slate-50"
                  onClick={() => openEventModal(event)}
                >
                  <EventRowCells event={event} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedEvent?.name ?? 'Event Details'}
        triggerRef={modalTriggerRef}
      >
        {selectedEvent && (
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Venue</dt>
              <dd className="font-medium text-text">{selectedEvent.venue}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Date</dt>
              <dd className="font-medium text-text">{formatDate(selectedEvent.date)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Tickets Sold</dt>
              <dd className="font-medium text-text">
                {selectedEvent.ticketsSold.toLocaleString()} /{' '}
                {selectedEvent.totalTickets.toLocaleString()}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Revenue</dt>
              <dd className="font-medium text-text">{formatCurrency(selectedEvent.revenue)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-text-muted">Status</dt>
              <dd className="font-medium text-text">{statusLabel(selectedEvent.status)}</dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  )
}
