import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X, LayoutGrid, ExternalLink, ArrowLeft } from 'lucide-react'
import { SYSTEMS, INTRANET_PATH } from '../../lib/apps.js'
import { BUSINESS_NAME } from '../../lib/business.js'
import { cn } from '../../lib/utils.js'

// Staff-facing area. Deliberately dark so it never reads as the public marketing
// site, and it does not use SiteLayout's header/footer for the same reason.
export default function IntranetLayout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-te-black font-body text-white">
      <a href="#intranet-main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-white focus:p-3 focus:text-te-black">
        Skip to content
      </a>

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-60 transform flex-col border-r border-te-yellow/20 bg-te-gray transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full',
          'lg:static lg:translate-x-0',
        )}
      >
        <div className="border-b border-te-yellow/20 px-5 py-5">
          <Link to={INTRANET_PATH} className="block" onClick={() => setOpen(false)}>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-te-yellow">Intranet</span>
            <span className="mt-1 block font-display text-lg font-semibold uppercase leading-tight tracking-tight">
              {BUSINESS_NAME}
            </span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <NavLink
            to={INTRANET_PATH}
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                'mx-2 flex items-center gap-3 px-3 py-2.5 font-display text-sm font-semibold uppercase tracking-wide transition-colors',
                isActive ? 'bg-te-yellow/15 text-te-yellow' : 'text-white/60 hover:bg-white/5 hover:text-white',
              )
            }
          >
            <LayoutGrid size={16} />
            Systems
          </NavLink>

          <p className="mt-6 px-5 font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
            Applications
          </p>
          <ul className="mt-2">
            {SYSTEMS.map((s) => (
              <li key={s.key}>
                <SidebarSystemLink system={s} onNavigate={() => setOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-te-yellow/20 px-5 py-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wide text-white/55 transition-colors hover:text-te-yellow"
          >
            <ArrowLeft size={13} />
            Back to website
          </Link>
        </div>
      </aside>

      {open ? <button type="button" aria-label="Close menu" className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} /> : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="text-white">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <span className="font-display text-sm font-semibold uppercase tracking-wide">Intranet</span>
        </header>
        <main id="intranet-main" className="min-w-0 flex-1 px-5 py-8 md:px-8 md:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function SidebarSystemLink({ system, onNavigate }) {
  const base =
    'mx-2 flex items-center gap-2.5 px-3 py-2 text-sm transition-colors'

  if (!system.external) {
    return (
      <NavLink
        to={system.url}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(base, isActive ? 'bg-te-yellow/15 text-te-yellow' : 'text-white/60 hover:bg-white/5 hover:text-white')
        }
      >
        {system.name}
      </NavLink>
    )
  }

  if (!system.url) {
    return (
      <span className={cn(base, 'cursor-not-allowed text-white/25')} title="Live address not confirmed yet">
        {system.name}
      </span>
    )
  }

  return (
    <a
      href={system.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
      className={cn(base, 'text-white/60 hover:bg-white/5 hover:text-white')}
    >
      {system.name}
      <ExternalLink size={12} className="ml-auto opacity-60" />
    </a>
  )
}
