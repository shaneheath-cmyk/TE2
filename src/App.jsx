import { Routes, Route } from 'react-router-dom'
import SiteLayout from './components/site/SiteLayout.jsx'
import IntranetLayout from './components/intranet/IntranetLayout.jsx'
import Home from './pages/Home.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import IntranetHome from './pages/intranet/IntranetHome.jsx'
import { SERVICES } from './lib/services.js'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about-guy" element={<ComingSoon title="About Guy" />} />
        <Route path="/services" element={<ComingSoon title="Services Overview" />} />
        {SERVICES.map((s) => (
          <Route key={s.slug} path={`/services/${s.slug}`} element={<ComingSoon title={s.title} />} />
        ))}
        <Route path="/industries" element={<ComingSoon title="Industries" />} />
        <Route path="/projects" element={<ComingSoon title="Projects" />} />
        <Route path="/consulting" element={<ComingSoon title="Consulting" />} />
        <Route path="/training" element={<ComingSoon title="Training" />} />
        <Route path="/portal" element={<ComingSoon title="Client Portal" />} />
        <Route path="/contact" element={<ComingSoon title="Contact" />} />
        <Route path="/request-assessment" element={<ComingSoon title="Request a Site Assessment" />} />
        <Route path="/capability-statement" element={<ComingSoon title="Capability Statement" />} />
        <Route path="/privacy" element={<ComingSoon title="Privacy" />} />
        <Route path="/terms" element={<ComingSoon title="Terms and Website Use" />} />
        <Route path="*" element={<ComingSoon title="Page Not Found" />} />
      </Route>

      {/* Staff intranet — its own chrome, deliberately outside the public SiteLayout */}
      <Route path="/intranet" element={<IntranetLayout />}>
        <Route index element={<IntranetHome />} />
      </Route>
    </Routes>
  )
}
