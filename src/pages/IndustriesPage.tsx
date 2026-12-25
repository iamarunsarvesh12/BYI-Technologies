import { useEffect } from 'react'
import SiteLayout from '../components/layout/SiteLayout'
import IndustriesSection from '../components/sections/IndustriesSection'
import ProcessSection from '../components/sections/ProcessSection'
import FinalCtaSection from '../components/sections/FinalCtaSection'

const pageTitle = 'Industries | BYI Technologies'
const pageDescription =
  'Engineering excellence across mobility, electrified systems, and heavy industry. Discover how our disciplined workflow supports product development from concept to production.'

export default function IndustriesPage() {
  useEffect(() => {
    const previousTitle = document.title
    const metaDescription = document.querySelector('meta[name="description"]')
    const previousDescription = metaDescription?.getAttribute('content') ?? null

    document.title = pageTitle
    metaDescription?.setAttribute('content', pageDescription)

    return () => {
      document.title = previousTitle
      if (metaDescription && previousDescription !== null) {
        metaDescription.setAttribute('content', previousDescription)
      }
    }
  }, [])

  return (
    <SiteLayout>
      <div className="bg-porcelain pt-24 pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-orbit-aubergine">
            Industries We Serve
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-orbit-aubergine/70">
            From passenger vehicles to industrial equipment, our modular engineering workflow provides consistent, high-performance results across diverse sectors.
          </p>
        </div>
      </div>
      <IndustriesSection />
      <ProcessSection />
      <FinalCtaSection />
    </SiteLayout>
  )
}
