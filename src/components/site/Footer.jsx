import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { LogoLockup } from './Logo.jsx'
import { PHONE, PHONE_HREF, EMAIL, ABN, POSTAL_ADDRESS, SERVICE_AREA } from '../../lib/business.js'

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { to: '/about-guy', label: 'About Guy' },
      { to: '/projects', label: 'Projects' },
      { to: '/consulting', label: 'Consulting' },
      { to: '/training', label: 'Training' },
    ],
  },
  {
    title: 'Services',
    links: [
      { to: '/services', label: 'All Services' },
      { to: '/industries', label: 'Industries' },
      { to: '/capability-statement', label: 'Capability Statement' },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/portal', label: 'Client Portal Login' },
      { to: '/intranet', label: 'Staff Intranet' },
      { to: '/contact', label: 'Contact' },
      { to: '/privacy', label: 'Privacy' },
      { to: '/terms', label: 'Terms &amp; Website Use'.replace('&amp;', '&') },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-te-black text-white">
      <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <LogoLockup className="brightness-0 invert" />
          <p className="mt-5 max-w-xs text-sm text-white/60">
            Specialist drill, blast and rock-removal solutions across {SERVICE_AREA}.
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/70">
            <p className="flex items-center gap-2"><Phone size={14} /> <a href={PHONE_HREF} className="hover:text-te-yellow">{PHONE}</a></p>
            <p className="flex items-center gap-2"><Mail size={14} /> <a href={`mailto:${EMAIL}`} className="hover:text-te-yellow">{EMAIL}</a></p>
            <p className="flex items-center gap-2"><MapPin size={14} /> {POSTAL_ADDRESS}</p>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/80 hover:text-te-yellow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[min(1240px,calc(100%-40px))] flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 md:flex-row">
          <span>&copy; {new Date().getFullYear()} {`Tablelands Explosives.2`} &middot; ABN {ABN}</span>
          <span>Built on precision. Delivered with impact.</span>
        </div>
      </div>
    </footer>
  )
}
