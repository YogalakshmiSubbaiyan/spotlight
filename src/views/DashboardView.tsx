import { useCallback, useEffect, useState } from 'react'
import { fetchActivityFeed, fetchDashboardMetrics } from '../services/mockApi'
import type { ActivityItem, DashboardMetrics } from '../types/event'
import { ActivityFeedSkeleton, MetricCardSkeleton } from '../components/ui/Skeleton'
import { ErrorState } from '../components/ui/StateViews'
import { formatCurrency, formatRelativeTime } from '../utils/format'

const activityIcons = {
  sale: (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  ),
  alert: (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
  ),
  update: (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-spotlight-50 text-spotlight-600">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  ),
}

function MetricCard({
  label,
  value,
  change,
}: {
  label: string
  value: string
  change?: string
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-sm">
      <p className="text-sm font-medium text-text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight text-text">{value}</p>
      {change && <p className="mt-1 text-xs text-emerald-600">{change}</p>}
    </div>
  )
}

function ActivityItemRow({ item }: { item: ActivityItem }) {
  return (
    <div className="flex gap-3 border-b border-border py-3 last:border-0">
      {activityIcons[item.type]}
      <div className="min-w-0 flex-1">
        <p className="text-sm text-text">{item.message}</p>
        <p className="mt-0.5 text-xs text-text-muted">{formatRelativeTime(item.timestamp)}</p>
      </div>
    </div>
  )
}

export function DashboardView() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null)
  const [activity, setActivity] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [metricsData, activityData] = await Promise.all([
        fetchDashboardMetrics(),
        fetchActivityFeed(),
      ])
      setMetrics(metricsData)
      setActivity(activityData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  if (error) {
    return <ErrorState message={error} onRetry={loadData} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text">Analytics Overview</h2>
        <p className="mt-1 text-sm text-text-muted">
          Monitor live ticket sales, revenue streams, and venue capacity at a glance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <MetricCardSkeleton key={i} />)
        ) : metrics ? (
          <>
            <MetricCard
              label="Total Revenue"
              value={formatCurrency(metrics.totalRevenue)}
              change="+12.4% vs last month"
            />
            <MetricCard
              label="Tickets Sold"
              value={metrics.ticketsSold.toLocaleString()}
              change="+8.2% vs last month"
            />
            <MetricCard
              label="Active Events"
              value={String(metrics.activeEvents)}
            />
            <MetricCard
              label="Avg. Occupancy"
              value={`${metrics.avgOccupancy}%`}
              change="+3.1% vs last week"
            />
          </>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-surface shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-text">Live Activity Feed</h3>
            <p className="text-xs text-text-muted">Real-time sales and venue alerts</p>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </span>
        </div>
        <div className="px-5 py-2">
          {loading ? (
            <ActivityFeedSkeleton />
          ) : (
            activity.map((item) => <ActivityItemRow key={item.id} item={item} />)
          )}
        </div>
      </div>
    </div>
  )
}
