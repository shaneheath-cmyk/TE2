import { Award, MapPin, ShieldCheck, Mountain, GraduationCap } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import logoMark from '../assets/brand/logo-mark.png'

const TRUST_ITEMS = [
  { icon: MapPin, label: 'NSW and ACT service capability' },
  { icon: Award, label: 'Expert-led project delivery' },
  { icon: ShieldCheck, label: 'Civil and infrastructure experience' },
  { icon: Mountain, label: 'Difficult-access capability' },
  { icon: GraduationCap, label: 'Consulting and training available' },
]

export default function Hero() {
  return (
    <section className="bg-te-black text-white">
      <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-1 items-center gap-12 py-20 md:grid-cols-[1.1fr_.9fr] md:py-28">
        <div className="reveal">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-te-red">
            NSW &amp; ACT Drill, Blast and Rock-Removal Specialists
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.08] tracking-tight md:text-6xl">
            Specialist Drill, Blast and Rock-Removal Solutions
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Experienced, practical and controlled project delivery across NSW and the ACT for civil, quarry,
            infrastructure, geotechnical and difficult-access works.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/request-assessment">Request a Site Assessment</Button>
            <Button to="/contact" variant="ghost">
              Submit a Project Enquiry
            </Button>
          </div>
          <Button to="/services" variant="outline" className="mt-4 border-white/40 text-white hover:bg-white hover:text-te-black">
            View Capabilities
          </Button>
        </div>

        <div className="reveal flex justify-center">
          <div className="relative grid aspect-square w-full max-w-sm place-items-center border border-white/10 bg-te-gray/40">
            <img src={logoMark} alt="Tablelands Explosives.2 mark" className="w-3/5" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-te-gray/30">
        <div className="mx-auto grid w-[min(1240px,calc(100%-40px))] grid-cols-2 gap-4 py-6 text-xs font-semibold uppercase tracking-wide sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/80">
              <Icon size={16} className="shrink-0 text-te-yellow" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
