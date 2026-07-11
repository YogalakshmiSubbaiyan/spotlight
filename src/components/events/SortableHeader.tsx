import type { SortDirection, SortField } from '../../types/event'

interface SortableHeaderProps {
  label: string
  field: SortField
  activeField: SortField | null
  direction: SortDirection
  onSort: (field: SortField) => void
  className?: string
}

function SortIcon({
  field,
  activeField,
  direction,
}: {
  field: SortField
  activeField: SortField | null
  direction: SortDirection
}) {
  const isActive = activeField === field

  return (
    <span className="ml-1 inline-flex flex-col text-[10px] leading-none" aria-hidden="true">
      <svg
        className={`h-2.5 w-2.5 ${isActive && direction === 'asc' ? 'text-spotlight-600' : 'text-slate-300'}`}
        viewBox="0 0 10 6"
        fill="currentColor"
      >
        <path d="M5 0L10 6H0z" />
      </svg>
      <svg
        className={`-mt-0.5 h-2.5 w-2.5 ${isActive && direction === 'desc' ? 'text-spotlight-600' : 'text-slate-300'}`}
        viewBox="0 0 10 6"
        fill="currentColor"
      >
        <path d="M5 6L0 0h10z" />
      </svg>
    </span>
  )
}

export function SortableHeader({
  label,
  field,
  activeField,
  direction,
  onSort,
  className = '',
}: SortableHeaderProps) {
  const isActive = activeField === field
  const sortLabel = isActive
    ? `${label}, sorted ${direction === 'asc' ? 'ascending' : 'descending'}`
    : `${label}, sortable`

  return (
    <th scope="col" className={`px-4 py-3 text-left ${className}`}>
      <button
        type="button"
        onClick={() => onSort(field)}
        aria-label={sortLabel}
        className="group inline-flex items-center text-xs font-semibold uppercase tracking-wider text-text-muted transition hover:text-text focus:outline-none focus:ring-2 focus:ring-spotlight-500/30 focus:ring-offset-1"
      >
        {label}
        <SortIcon field={field} activeField={activeField} direction={direction} />
      </button>
    </th>
  )
}

export function StaticHeader({ label, className = '' }: { label: string; className?: string }) {
  return (
    <th
      scope="col"
      className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted ${className}`}
    >
      {label}
    </th>
  )
}
