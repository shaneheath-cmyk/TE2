import { Link } from 'react-router-dom'
import { Section, Eyebrow } from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import { INTRANET_PATH } from '../lib/apps.js'

const CAPABILITIES = [
  'Upload drawings',
  'Access project documents',
  'Review proposals',
  'Approve variations',
  'Track key project actions',
  'Download completion records',
  'Access training records where relevant',
]

export default function SystemsPortal() {
  return (
    <Section id="portal" className="bg-te-gray text-white">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="reveal">
          <Eyebrow light>Systems &amp; Client Control</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
            Clear Project Information. Controlled Access.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/75">
            Approved clients get a secure, controlled view of their project through TE2 Wedge &mdash; without turning the
            public website into a software dashboard.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/portal">Client Portal Login</Button>
            <Button to="/contact" variant="ghost">
              Submit Project Documents
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/60">
            TE2 staff:{' '}
            <Link
              to={INTRANET_PATH}
              className="font-semibold text-te-yellow underline decoration-te-yellow/40 underline-offset-4 hover:decoration-te-yellow"
            >
              open the operations intranet
            </Link>
            .
          </p>
        </div>
        <ul className="reveal grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CAPABILITIES.map((c) => (
            <li key={c} className="border border-white/15 px-4 py-3 text-sm text-white/85">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
