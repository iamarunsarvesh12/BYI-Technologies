import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import WhyByiSection from '../components/sections/WhyByiSection'
import BrandCTA from '../components/ui/BrandCTA'
import Reveal from '../components/ui/Reveal'

const pageTitle = 'Why BYI | BYI Technologies'

export default function WhyByiPage() {
  useEffect(() => {
    document.title = pageTitle
  }, [])

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-orbit-aubergine">
              Engineering Beyond<br />
              <span className="text-ultraviolet">Conventional Thinking.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-orbit-aubergine/70">
              BYI Technologies delivers an integrated engineering workflow that turns ambitious concepts into reality, balancing creative styling with technical manufacturing feasibility.
            </p>
            <div className="mt-10">
              <BrandCTA href="/#contact">Let's Talk Engineering</BrandCTA>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyByiSection />

      <section className="bg-orbit-aubergine py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.035em] text-porcelain">
              Four Principles of Engineering.
            </h2>
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Design with Purpose', text: 'Every element serves a functional or aesthetic goal.' },
                { title: 'Engineering Precision', text: 'Data-driven accuracy in every CAD model.' },
                { title: 'Manufacturing Awareness', text: 'Designing for efficiency from day one.' },
                { title: 'Continuous Validation', text: 'Proving concepts through rigorous testing.' },
              ].map((item) => (
                <div key={item.title} className="border-t border-white/10 pt-8">
                  <h3 className="font-display text-xl font-bold text-acid-lime">{item.title}</h3>
                  <p className="mt-3 text-porcelain/70">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCtaSection
        eyebrow="Start Your Project"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </SiteLayout>
  )
}
