import { lazy, Suspense, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import AboutSection from './components/sections/AboutSection'
import CapabilitiesSection from './components/sections/CapabilitiesSection'
import EngineeringStrip from './components/sections/EngineeringStrip'
import FinalCtaSection from './components/sections/FinalCtaSection'
import Hero from './components/sections/Hero'
import IndustriesSection from './components/sections/IndustriesSection'
import ProcessSection from './components/sections/ProcessSection'
import IntroOverlay from './components/intro/IntroOverlay'
import CareerGallery from './components/ui/CareerGallery'

const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'))
const WhyByiPage = lazy(() => import('./pages/WhyByiPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CareersPage = lazy(() => import('./pages/CareersPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))

function HomePage() {
  return (
    <SiteLayout>
      <section id="home" className="scroll-mt-24">
        <Hero />
        <EngineeringStrip />
      </section>
      <section id="about" className="scroll-mt-24">
        <AboutSection />
      </section>
      <section id="services" className="scroll-mt-24">
        <CapabilitiesSection />
        <ProcessSection />
      </section>
      <section id="industries" className="scroll-mt-24">
        <IndustriesSection />
      </section>
      <section id="careers" className="scroll-mt-24 py-24 sm:py-32 bg-porcelain">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
           <h2 className="font-display text-4xl font-bold text-orbit-aubergine mb-12">What You'll Engineer at BYI</h2>
           <CareerGallery />
        </div>
      </section>
      <section id="blog" className="scroll-mt-24">
        <div className="py-20 text-center text-orbit-aubergine font-display text-4xl">Blog Content</div>
      </section>
      <section id="contact" className="scroll-mt-24">
        <FinalCtaSection />
      </section>
    </SiteLayout>
  )
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen items-center justify-center bg-orbit-aubergine text-porcelain"
    >
      <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-luminous-mint">
        <span className="h-2 w-2 animate-pulse rounded-full bg-acid-lime" aria-hidden="true" />
        BYI Technologies
      </div>
    </div>
  )
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const introSeen = sessionStorage.getItem('byi_intro_seen')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if ((params.get('intro') === '1' || !introSeen) && !prefersReducedMotion) {
      sessionStorage.setItem('byi_intro_seen', 'true')
      return true
    }
    return false
  })

  return (
    <>
      {showIntro && <IntroOverlay onComplete={() => setShowIntro(false)} />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<Suspense fallback={<RouteFallback />}><AboutPage /></Suspense>} />
        <Route path="/services" element={<Suspense fallback={<RouteFallback />}><ServicesPage /></Suspense>} />
        <Route path="/industries" element={<Suspense fallback={<RouteFallback />}><IndustriesPage /></Suspense>} />
        <Route path="/why-byi" element={<Suspense fallback={<RouteFallback />}><WhyByiPage /></Suspense>} />
        <Route path="/projects" element={<Suspense fallback={<RouteFallback />}><ProjectsPage /></Suspense>} />
        <Route path="/resources" element={<Suspense fallback={<RouteFallback />}><ResourcesPage /></Suspense>} />
        <Route path="/contact" element={<Suspense fallback={<RouteFallback />}><ContactPage /></Suspense>} />
        <Route path="/careers" element={<Suspense fallback={<RouteFallback />}><CareersPage /></Suspense>} />
        <Route path="/blog" element={<Suspense fallback={<RouteFallback />}><BlogPage /></Suspense>} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  )
}