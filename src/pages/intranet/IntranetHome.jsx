import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { SYSTEMS } from '../../lib/apps.js'
import { OWNER_NAME, SERVICE_AREA } from '../../lib/business.js'
import { cn } from '../../lib/utils.js'

export default function IntranetHome() {
  const pending = SYSTEMS.filter((s) => s.external && !s.url)

  return (
    <div className="mx-auto w-full max-w-site">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-te-yellow">Systems</p>
      <h1 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
        TE2 Operations Hub
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
        Every TE2 system in one place — {OWNER_NAME}&apos;s operational stack for {SERVICE_AREA}. Client-facing access
        stays inside the Client Portal; the rest is internal.
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SYSTEMS.map((s) => (
          <li key={s.key}>
            <SystemTile system={s} />
          </li>
        ))}
      </ul>

      {pending.length ? (
        <p className="mt-8 max-w-2xl border-l-2 border-te-yellow/50 pl-4 text-xs leading-relaxed text-white/50">
          {pending.length === 1 ? 'One system is' : `${pending.length} systems are`} awaiting a published address:{' '}
          {pending.map((s) => s.name).join(', ')}. Their addresses are deliberately not guessed — set{' '}
          <code className="text-white/70">url</code> in <code className="text-white/70">src/lib/apps.js</code> to switch
          a tile on.
        </p>
      ) : null}
    </div>
  )
}

function SystemTile({ system }) {
  const shell =
    'flex h-full flex-col border p-5 transition-colors'
  const live = 'border-white/15 bg-te-gray hover:border-te-yellow/60'
  const dead = 'border-white/10 bg-te-gray/40'

  const body = (
    <>
      <div className="flex items-start gap-3">
        <h2 className="font-display text-base font-semibold uppercase tracking-wide">{system.name}</h2>
        {system.external ? (
          system.url ? (
            <ExternalLink size={14} className="ml-auto mt-0.5 shrink-0 text-te-yellow" />
          ) : null
        ) : (
          <ArrowRight size={14} className="ml-auto mt-0.5 shrink-0 text-te-yellow" />
        )}
      </div>
      <p className="mt-2 text-sm text-white/75">{system.blurb}</p>
      <p className="mt-2 text-xs leading-relaxed text-white/45">{system.detail}</p>
      {system.external && !system.url ? (
        <span className="mt-4 inline-block border border-te-yellow/40 px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-te-yellow/80">
          Link pending
        </span>
      ) : null}
    </>
  )

  if (!system.external) {
    return (
      <Link to={system.url} className={cn(shell, live)}>
        {body}
      </Link>
    )
  }
  if (!system.url) {
    return <div className={cn(shell, dead)}>{body}</div>
  }
  return (
    <a href={system.url} target="_blank" rel="noopener noreferrer" className={cn(shell, live)}>
      {body}
    </a>
  )
}
