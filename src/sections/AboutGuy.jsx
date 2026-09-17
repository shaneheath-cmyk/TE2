import { Section, Eyebrow } from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

export default function AboutGuy() {
  return (
    <Section id="about-guy">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[.8fr_1.2fr]">
        <div
          role="img"
          aria-label="Guy Heath site portrait placeholder"
          className="reveal grid aspect-[4/5] place-items-center border border-black/10 bg-te-gray text-center text-xs uppercase tracking-[0.18em] text-white/70"
        >
          <span>Professional site portrait &mdash; TBD</span>
        </div>
        <div className="reveal">
          <Eyebrow>About Guy</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
            Experience That Changes the Project Outcome
          </h2>
          <p className="mt-5 text-base leading-relaxed text-te-gray/85">
            Guy Heath has built his career around practical drilling, blasting and rock-removal work across difficult and
            varied project environments. His value lies not only in delivering the work, but in selecting the right
            method, identifying risk early and helping clients avoid unnecessary drilling, explosives, delay and cost.
          </p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-te-gray/60">
            Guy Heath &middot; MD &amp; Shotfirer
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/about-guy">Read Guy&rsquo;s Profile</Button>
            <Button to="/consulting" variant="outline">
              Request Technical Consultation
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
