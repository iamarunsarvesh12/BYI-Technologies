import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import BrandCTA from '../components/ui/BrandCTA'
import CareerGallery from '../components/ui/CareerGallery'

const pageTitle = 'Careers | BYI Technologies'

export default function CareersPage() {
  useEffect(() => {
    document.title = pageTitle
  }, [])

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Join Our Team"
              title={<>Building the future <span className="text-ultraviolet">of engineering.</span></>}
              description="We look for disciplined engineers, designers and innovators who thrive at the intersection of creativity and technical rigor."
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-orbit-aubergine mb-12">What You'll Engineer at BYI</h2>
            <CareerGallery />
          </Reveal>
        </div>
      </section>

      <section className="bg-orbit-aubergine py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <h2 className="font-display text-3xl font-bold text-porcelain">Our Culture & Domains</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {['Automotive Systems', 'Mobility Engineering', 'CAD & CAE Analysis', 'Prototyping & Builds', 'Tooling & Quality'].map((domain) => (
              <div key={domain} className="border-l-2 border-acid-lime pl-6 py-2">
                <p className="font-display text-xl font-bold text-porcelain">{domain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 text-center">
          <h3 className="font-display text-3xl font-bold text-orbit-aubergine">Current Openings</h3>
          <p className="mt-6 text-orbit-aubergine/70 max-w-xl mx-auto">We are always looking for exceptional talent. If you have a background in any of our core domains, please reach out via our contact form.</p>
          <div className="mt-10">
            <BrandCTA href="/contact">Submit General Application</BrandCTA>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
