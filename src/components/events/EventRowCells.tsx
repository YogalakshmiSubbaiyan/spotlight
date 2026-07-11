import type { EventRecord, EventStatus } from '../../types/event'
import { formatCurrency, formatDate, statusLabels, statusStyles } from '../../utils/format'

export function StatusBadge({ status }: { status: EventStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  )
}

export function EventRowCells({ event }: { event: EventRecord }) {
  return (
    <>
      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-text">
        {event.name}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-text-muted">{event.venue}</td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-text-muted">
        {formatDate(event.date)}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-text">
        {event.ticketsSold.toLocaleString()}
        <span className="text-text-muted"> / {event.totalTickets.toLocaleString()}</span>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-text">
        {formatCurrency(event.revenue)}
      </td>
      <td className="whitespace-nowrap px-4 py-3">
        <StatusBadge status={event.status} />
      </td>
    </>
  )
}
