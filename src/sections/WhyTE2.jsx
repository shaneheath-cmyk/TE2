import { UserCheck, Mountain, Wrench, FileCheck2 } from 'lucide-react'
import { Section, SectionHeading } from '../components/ui/Section.jsx'
import { Card } from '../components/ui/Card.jsx'

const REASONS = [
  {
    icon: UserCheck,
    title: 'Expert-Led',
    copy: 'Guy remains directly involved in technical planning, methodology and complex project decisions.',
  },
  {
    icon: Mountain,
    title: 'Difficult Work',
    copy: 'TE2 is suited to constrained access, complex rock conditions, close-proximity work and non-standard projects.',
  },
  {
    icon: Wrench,
    title: 'Practical Delivery',
    copy: 'Methods are selected according to site constraints, project outcome and operational efficiency.',
  },
  {
    icon: FileCheck2,
    title: 'Controlled Records',
    copy: 'Projects are supported by structured documentation, client communication and operational controls through TE2 Wedge.',
  },
]

export default function WhyTE2() {
  return (
    <Section>
      <SectionHeading eyebrow="Why TE2" title="Judgement, not just equipment" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map(({ icon: Icon, title, copy }) => (
          <Card key={title} className="reveal border-t-4 border-t-te-red">
            <Icon size={28} className="text-te-red" />
            <h3 className="mt-5 font-display text-lg font-semibold uppercase">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-te-gray/80">{copy}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
