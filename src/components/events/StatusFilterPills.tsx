import type { EventStatus } from '../../types/event'

const STATUS_FILTERS: { value: EventStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'sold_out', label: 'Sold Out' },
  { value: 'draft', label: 'Draft' },
]

interface StatusFilterPillsProps {
  value: EventStatus | 'all'
  onChange: (status: EventStatus | 'all') => void
}

export function StatusFilterPills({ value, onChange }: StatusFilterPillsProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter by status"
    >
      {STATUS_FILTERS.map((filter) => {
        const isActive = value === filter.value
        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-spotlight-500/30 ${
              isActive
                ? 'bg-spotlight-600 text-white shadow-sm'
                : 'border border-border bg-surface text-text-muted hover:border-spotlight-300 hover:text-text'
            }`}
          >
            {filter.label}
          </button>
        )
      })}
    </div>
  )
}
