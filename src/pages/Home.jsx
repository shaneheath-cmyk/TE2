import { useReveal } from '../lib/useReveal.js'
import Hero from '../sections/Hero.jsx'
import WhyTE2 from '../sections/WhyTE2.jsx'
import Services from '../sections/Services.jsx'
import AboutGuy from '../sections/AboutGuy.jsx'
import Industries from '../sections/Industries.jsx'
import FeaturedProjects from '../sections/FeaturedProjects.jsx'
import Consulting from '../sections/Consulting.jsx'
import Training from '../sections/Training.jsx'
import SystemsPortal from '../sections/SystemsPortal.jsx'
import ClosingCTA from '../sections/ClosingCTA.jsx'

export default function Home() {
  useReveal()
  return (
    <>
      <Hero />
      <WhyTE2 />
      <Services />
      <AboutGuy />
      <Industries />
      <FeaturedProjects />
      <Consulting />
      <Training />
      <SystemsPortal />
      <ClosingCTA />
    </>
  )
}
