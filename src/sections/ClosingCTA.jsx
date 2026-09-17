import { useState } from 'react'
import { Phone } from 'lucide-react'
import { Section } from '../components/ui/Section.jsx'
import Field from '../components/ui/Field.jsx'
import Button from '../components/ui/Button.jsx'
import { PHONE, PHONE_HREF } from '../lib/business.js'

export default function ClosingCTA() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <Section id="contact" className="bg-te-red text-white">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-[.9fr_1.1fr]">
        <div className="reveal">
          <h2 className="font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
            Bring Us the Difficult Part of the Project
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Send through the site details, drawings or project constraints and TE2 will review the appropriate next
            step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/request-assessment" variant="dark">
              Request a Site Assessment
            </Button>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 border border-white/60 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wide hover:bg-white/10">
              <Phone size={16} /> Call TE2 &middot; {PHONE}
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="reveal grid grid-cols-1 gap-4 border border-white/25 bg-white/5 p-6 sm:grid-cols-2">
          <Field dark label="Organisation" name="organisation" />
          <Field dark label="Contact Name" name="contactName" required />
          <Field dark label="Email" name="email" type="email" required />
          <Field dark label="Phone" name="phone" type="tel" required />
          <Field dark label="Project Location" name="location" />
          <Field dark label="Project Type" name="projectType" />
          <Field dark as="textarea" className="sm:col-span-2" label="Brief Description" name="description" required />
          <Field dark label="Required Date" name="requiredDate" type="date" />
          <Field dark as="select" label="Site-Access Status" name="siteAccess">
            <option value="">Select&hellip;</option>
            <option>Confirmed access</option>
            <option>Access to be arranged</option>
            <option>Unknown / to discuss</option>
          </Field>
          <Field dark as="select" label="Documents Available" name="documents" className="sm:col-span-2">
            <option value="">Select&hellip;</option>
            <option>Drawings available</option>
            <option>Geotechnical information available</option>
            <option>No documents yet</option>
          </Field>
          <Field dark as="select" label="Preferred Contact Method" name="contactMethod" className="sm:col-span-2">
            <option value="">Select&hellip;</option>
            <option>Phone</option>
            <option>Email</option>
          </Field>
          <button type="submit" className="bg-white px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-te-red hover:bg-white/90 sm:col-span-2">
            Submit Project Enquiry
          </button>
          <p role="status" className="text-xs text-white/80 sm:col-span-2">
            {submitted
              ? 'Enquiry captured in this preview only. Connect the production endpoint and Wedge intake before launch.'
              : 'Demo form only. Submissions here are not yet connected to TE2 Wedge.'}
          </p>
        </form>
      </div>
    </Section>
  )
}
