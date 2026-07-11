import type { EventStatus } from '../types/event'

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateStr + 'T00:00:00'))
}

export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

const statusStyles: Record<EventStatus, string> = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  sold_out: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  draft: 'bg-slate-100 text-slate-600 ring-slate-500/20',
}

const statusLabels: Record<EventStatus, string> = {
  active: 'Active',
  sold_out: 'Sold Out',
  draft: 'Draft',
}

export function statusLabel(status: EventStatus): string {
  return statusLabels[status]
}

export { statusStyles, statusLabels }
