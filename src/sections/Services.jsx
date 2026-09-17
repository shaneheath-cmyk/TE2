import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '../components/ui/Section.jsx'
import { SERVICES } from '../lib/services.js'

export default function Services() {
  return (
    <Section id="services" className="bg-te-ivory">
      <SectionHeading
        eyebrow="Core Services"
        title="Where TE2 is engaged"
        description="Ten core capabilities, each backed by planning, method selection and documented delivery."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            to={`/services/${service.slug}`}
            className="reveal group flex flex-col justify-between border border-black/10 bg-white p-6 transition-colors hover:border-te-red"
          >
            <div>
              <h3 className="font-display text-base font-semibold uppercase leading-snug">{service.title}</h3>
              <p className="mt-2 text-sm text-te-gray/80">{service.copy}</p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wide text-te-red">
              View Details <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
