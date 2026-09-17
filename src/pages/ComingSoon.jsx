import { Section } from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

export default function ComingSoon({ title }) {
  return (
    <Section className="py-32 text-center">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-te-red">Next build stage</p>
      <h1 className="mt-3 font-display text-3xl font-semibold uppercase text-te-black md:text-4xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-lg text-te-gray/80">
        This page is scoped in the approved build brief and follows in the next build stage, after the homepage direction is
        signed off.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button to="/">Back to Home</Button>
        <Button to="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </Section>
  )
}
