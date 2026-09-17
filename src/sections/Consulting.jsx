import { Section, Eyebrow } from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

const AREAS = [
  'Feasibility',
  'Site and methodology review',
  'Tender input',
  'Project troubleshooting',
  'Controlled blasting options',
  'Drilling and explosive-use optimisation',
  'Difficult-site assessment',
]

export default function Consulting() {
  return (
    <Section id="consulting">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="reveal">
          <Eyebrow>Consulting</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
            Specialist Advice Before the Work Begins
          </h2>
          <p className="mt-5 text-base leading-relaxed text-te-gray/85">
            TE2 provides independent technical consulting for projects that need experienced judgement before drilling or
            explosives are involved.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/consulting">Request Consulting</Button>
            <Button to="/contact" variant="outline">
              Discuss a Project
            </Button>
          </div>
        </div>
        <ul className="reveal grid grid-cols-1 gap-3 self-start sm:grid-cols-2">
          {AREAS.map((area) => (
            <li key={area} className="border-l-4 border-te-red bg-te-ivory px-4 py-3 text-sm font-medium">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
