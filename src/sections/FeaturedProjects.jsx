import { Section, SectionHeading } from '../components/ui/Section.jsx'
import { Card } from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'

const PROJECTS = [
  { title: 'Difficult-Access Hand Drilling', category: 'Difficult Access' },
  { title: 'Controlled Civil Rock Removal', category: 'Civil' },
  { title: 'Wind and Infrastructure Project Support', category: 'Renewable Energy' },
]

export default function FeaturedProjects() {
  return (
    <Section id="projects" className="bg-te-ivory">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Recent project categories"
        description="Case-study detail (location, challenge, method, outcome) is pending approved content and project imagery — placeholders below hold the intended structure."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROJECTS.map((p) => (
          <Card key={p.title} className="reveal">
            <div className="mb-5 grid aspect-video place-items-center bg-te-gray text-xs uppercase tracking-wide text-white/60">
              Project image &mdash; TBD
            </div>
            <p className="font-display text-xs font-semibold uppercase tracking-wide text-te-red">{p.category}</p>
            <h3 className="mt-2 font-display text-lg font-semibold uppercase">{p.title}</h3>
            <p className="mt-2 text-sm text-te-gray/70">Challenge, method and outcome to be added once the case study is approved.</p>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Button to="/projects" variant="outline">
          View all Projects
        </Button>
      </div>
    </Section>
  )
}
