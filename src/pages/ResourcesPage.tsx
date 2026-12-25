import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import Reveal from '../components/ui/Reveal'

const pageTitle = 'Resources | BYI Technologies'

export default function ResourcesPage() {
  useEffect(() => {
    document.title = pageTitle
  }, [])

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-orbit-aubergine">
              Engineering Knowledge.<br />
              <span className="text-acid-lime">Practical Perspectives.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {['Automotive Engineering', 'EV Engineering', 'Product Design', 'CAD & CAE', 'Manufacturing & Quality'].map((cat) => (
              <div key={cat} className="border-l-2 border-ultraviolet pl-6">
                <h3 className="font-display text-xl font-bold text-orbit-aubergine">{cat}</h3>
                <p className="mt-4 text-orbit-aubergine/70">Coming soon: Technical insights and perspectives in {cat}.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </SiteLayout>
  )
}
