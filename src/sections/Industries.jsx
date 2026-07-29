import { Section, SectionHeading } from '../components/ui/Section.jsx'
import { DarkCard } from '../components/ui/Card.jsx'

const INDUSTRIES = [
  { title: 'Civil Infrastructure', copy: 'Rock removal and controlled blasting integrated with civil construction programmes.' },
  { title: 'Quarrying and Materials', copy: 'Production drilling and blasting supporting ongoing quarry output.' },
  { title: 'Renewable Energy', copy: 'Site preparation and rock removal for wind and infrastructure projects.' },
  { title: 'Geotechnical and Slope Works', copy: 'Stabilisation, anchoring and difficult-access rock work.' },
  { title: 'Government and Councils', copy: 'Documented, controlled delivery for public infrastructure and remedial works.' },
  { title: 'Telecommunications', copy: 'Rock removal and drilling in constrained infrastructure corridors.' },
  { title: 'Emergency and Remedial Works', copy: 'Rapid, controlled response for rockfall and remedial site conditions.' },
]

export default function Industries() {
  return (
    <Section id="industries" className="bg-te-black text-white">
      <SectionHeading eyebrow="Industries" title="Sectors TE2 supports" light />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((i) => (
          <DarkCard key={i.title} className="reveal">
            <h3 className="font-display text-base font-semibold uppercase">{i.title}</h3>
            <p className="mt-2 text-sm text-white/70">{i.copy}</p>
          </DarkCard>
        ))}
      </div>
    </Section>
  )
}
