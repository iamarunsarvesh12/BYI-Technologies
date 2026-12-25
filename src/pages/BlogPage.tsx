import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import BrandCTA from '../components/ui/BrandCTA'

const pageTitle = 'Blog & Insights | BYI Technologies'

export default function BlogPage() {
  useEffect(() => {
    document.title = pageTitle
  }, [])

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              index="07"
              eyebrow="Insights & Perspectives"
              title={<>Engineering <span className="text-luminous-mint">perspectives.</span></>}
              description="Technical deep-dives and insights from our team across the engineering lifecycle."
            />
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex gap-4 mb-12 flex-wrap">
            {['Engineering', 'Mobility', 'CAD/CAE', 'Tooling & PPAP'].map(cat => (
                <button key={cat} className="px-4 py-2 rounded-full border border-orbit-aubergine/20 text-sm font-bold hover:bg-orbit-aubergine hover:text-porcelain transition-colors">
                    {cat}
                </button>
            ))}
          </div>

          <div className="text-center py-24 border-2 border-dashed border-orbit-aubergine/10 rounded-2xl">
            <h3 className="font-display text-2xl font-bold text-orbit-aubergine">Articles Coming Soon</h3>
            <p className="mt-4 text-orbit-aubergine/60">We are currently preparing technical insights and perspectives.</p>
            <div className="mt-8">
                <BrandCTA href="/resources">Explore Resources</BrandCTA>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
