import { NavLink, useNavigate } from 'react-router'
import { LogOut, X } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { navSections } from './nav'

type SidebarProps = {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const navigate = useNavigate()

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation"
        className={`fixed inset-0 z-40 bg-primary/40 transition-opacity lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />

      <aside
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(18rem,88vw)] flex-col bg-primary text-on-primary transition-transform duration-200 ease-out lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:transition-none ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Desk navigation"
      >
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4 lg:h-16 lg:px-5">
          <NavLink
            to="/overview"
            className="rounded-sm text-xl font-bold tracking-[-0.07em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={onClose}
          >
            yuanira<span className="text-accent">.</span>
          </NavLink>
          <Button
            variant="ghost"
            size="icon"
            className="text-on-primary no-underline hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
            onClick={onClose}
            startIcon={<X />}
          />
        </div>

        <nav className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-3" aria-label="Primary">
          {navSections.map((section) => (
            <div key={section.label} className="grid gap-1">
              <p className="px-3 py-1 text-[0.65rem] font-semibold tracking-widest text-on-primary/45 uppercase">
                {section.label}
              </p>
              {section.items.map(({ label, to, icon: Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'bg-white/12 text-on-primary'
                        : 'text-on-primary/75 hover:bg-white/8 hover:text-on-primary'
                    }`
                  }
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{label}</span>
                  {badge != null && badge > 0 && (
                    <span className="grid min-w-5 place-items-center rounded-full bg-secondary px-1.5 py-0.5 text-[0.65rem] font-bold text-on-secondary">
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-white/10 p-3">
          <button
            type="button"
            className="inline-flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-on-primary/80 transition-colors hover:bg-danger hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => {
              onClose()
              navigate('/login')
            }}
          >
            <LogOut className="size-4 shrink-0" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
