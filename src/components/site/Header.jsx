import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { LogoLockup } from './Logo.jsx'
import { PHONE, PHONE_HREF } from '../../lib/business.js'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-guy', label: 'About Guy' },
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/projects', label: 'Projects' },
  { to: '/consulting', label: 'Consulting' },
  { to: '/training', label: 'Training' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30">
      <div className="hidden bg-te-black text-white md:block">
        <div className="mx-auto flex w-[min(1240px,calc(100%-40px))] items-center justify-between py-2 text-xs">
          <span className="uppercase tracking-wide text-white/70">NSW &amp; ACT &middot; Drill, Blast &amp; Rock-Removal Specialists</span>
          <div className="flex items-center gap-5">
            <a href={PHONE_HREF} className="flex items-center gap-1.5 font-semibold hover:text-te-yellow">
              <Phone size={13} /> {PHONE}
            </a>
            <Link to="/capability-statement" className="hover:text-te-yellow">
              Capability Statement
            </Link>
            <Link to="/portal" className="hover:text-te-yellow">
              Client Portal Login
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-black/10 bg-white">
        <div className="mx-auto flex h-20 w-[min(1240px,calc(100%-40px))] items-center justify-between gap-6">
          <LogoLockup />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `font-display text-xs font-semibold uppercase tracking-wide transition-colors ${
                    isActive ? 'text-te-red' : 'text-te-black hover:text-te-red'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/request-assessment"
            className="hidden bg-te-red px-5 py-3 font-display text-xs font-semibold uppercase tracking-wide text-white hover:bg-te-red/90 lg:inline-flex"
          >
            Request Assessment
          </Link>

          <button
            type="button"
            className="border border-black/15 p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
            <span className="sr-only">Toggle menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-b border-black/10 bg-white lg:hidden">
          <ul className="mx-auto flex w-[min(1240px,calc(100%-40px))] flex-col py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className="block border-b border-black/5 py-3 font-display text-sm font-semibold uppercase tracking-wide text-te-black"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/portal" onClick={() => setOpen(false)} className="block border-b border-black/5 py-3 font-display text-sm font-semibold uppercase tracking-wide text-te-black">
                Client Portal Login
              </Link>
            </li>
            <li className="py-4">
              <Link
                to="/request-assessment"
                onClick={() => setOpen(false)}
                className="block bg-te-red px-5 py-3 text-center font-display text-xs font-semibold uppercase tracking-wide text-white"
              >
                Request Assessment
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}

      <a
        href={PHONE_HREF}
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-te-red text-white shadow-lg lg:hidden"
        aria-label={`Call Tablelands Explosives.2 on ${PHONE}`}
      >
        <Phone size={22} />
      </a>
    </header>
  )
}
