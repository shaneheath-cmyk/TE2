import { Section, SectionHeading } from '../components/ui/Section.jsx'
import { Card } from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'

const LANES = [
  'Contractor awareness',
  'Project-manager awareness',
  'Blast-site communication',
  'Exclusion-zone awareness',
  'Project documentation',
  'Customised client training',
  'Government and asset-owner awareness',
]

export default function Training() {
  return (
    <Section id="training" className="bg-te-ivory">
      <SectionHeading
        eyebrow="Training"
        title="Practical Training Built From Field Experience"
        description="Field-derived, practical training for contractors, project managers and government teams working around drill and blast sites."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LANES.map((lane) => (
          <Card key={lane} className="reveal text-sm font-semibold">
            {lane}
          </Card>
        ))}
      </div>
      <p className="reveal mt-8 max-w-2xl text-xs leading-relaxed text-te-gray/70">
        TE2 training includes awareness, induction and professional-development programmes. Nationally recognised
        training will only be delivered through an appropriately authorised RTO arrangement where applicable.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button to="/training">Explore Training</Button>
        <Button to="/training" variant="outline">
          Discuss Government or Client Training
        </Button>
      </div>
    </Section>
  )
}
