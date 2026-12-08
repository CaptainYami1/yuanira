import { useLocation } from 'react-router'
import { Menu, Search } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { getPageTitle } from './nav'

type TopBarProps = {
  menuOpen: boolean
  onMenuClick: () => void
}

export function TopBar({ menuOpen, onMenuClick }: TopBarProps) {
  const { pathname } = useLocation()
  const title = getPageTitle(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-surface px-3 sm:px-4 lg:h-16 lg:px-6">
      <Button
        variant="secondary"
        size="icon"
        className="shrink-0 rounded-xl lg:hidden"
        aria-label="Open navigation"
        aria-controls="app-sidebar"
        aria-expanded={menuOpen}
        onClick={onMenuClick}
        startIcon={<Menu />}
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-text sm:text-base">{title}</p>
        <p className="hidden truncate text-xs text-text-muted sm:block">Yuanira exchange desk</p>
      </div>

      <div className="hidden min-w-0 flex-1 items-center md:flex lg:max-w-sm">
        <label className="relative w-full">
          <span className="sr-only">Search desk</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search transfers, customers…"
            className="h-10 w-full rounded-xl border border-border bg-surface-soft pr-3 pl-10 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div className="flex items-center gap-2 rounded-full bg-secondary py-1 pr-2.5 pl-1 sm:pr-3">
          <span
            className="grid size-8 place-items-center rounded-full bg-primary text-xs font-bold text-on-primary"
            aria-hidden="true"
          >
            AS
          </span>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-xs font-semibold text-on-secondary">Adesola</p>
            <p className="truncate text-[0.65rem] text-text-muted">Staff</p>
          </div>
        </div>
      </div>
    </header>
  )
}
