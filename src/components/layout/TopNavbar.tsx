interface TopNavbarProps {
  title: string
  subtitle?: string
  onMenuClick: () => void
}

export function TopNavbar({ title, subtitle, onMenuClick }: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-text-muted transition hover:bg-slate-100 hover:text-text lg:hidden"
          aria-label="Open navigation menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h1 className="text-base font-semibold text-text sm:text-lg">{title}</h1>
          {subtitle && (
            <p className="hidden text-xs text-text-muted sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="hidden rounded-lg p-2 text-text-muted transition hover:bg-slate-100 hover:text-text sm:block"
          aria-label="Notifications"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        <div className="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-spotlight-100 text-sm font-semibold text-spotlight-700">
            AM
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-text">Alex Morgan</p>
            <p className="text-xs text-text-muted">Venue Manager</p>
          </div>
        </div>
      </div>
    </header>
  )
}
