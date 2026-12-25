import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import Reveal from '../components/ui/Reveal'

const pageTitle = 'Projects | BYI Technologies'

export default function ProjectsPage() {
  useEffect(() => {
    document.title = pageTitle
  }, [])

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-orbit-aubergine">
              Ideas Into<br />
              <span className="text-luminous-mint">Engineering Possibilities.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-orbit-aubergine/70">
              We provide the engineering capabilities to support development from concept to manufacturing.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-orbit-aubergine py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <h2 className="font-display text-4xl font-bold text-porcelain">Core Capabilities</h2>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Vehicle component development',
              'Product design and CAD development',
              'Structural and packaging studies',
              'Functional prototype development',
              'Tooling and manufacturing preparation',
            ].map((cap) => (
              <div key={cap} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <p className="font-display text-xl font-bold text-porcelain">{cap}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 text-center">
          <h3 className="font-display text-3xl font-bold text-orbit-aubergine">Showcase Pending</h3>
          <p className="mt-4 text-orbit-aubergine/70">Detailed project showcases will be published when approved project information becomes available.</p>
        </div>
      </section>

      <FinalCtaSection />
    </SiteLayout>
  )
}
