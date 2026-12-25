import { useEffect } from 'react'
import IntegratedWorkflowSection from '../components/services/IntegratedWorkflowSection'
import ServiceDetailSection from '../components/services/ServiceDetailSection'
import ServicesHeroSection from '../components/services/ServicesHeroSection'
import ServicesOverviewSection from '../components/services/ServicesOverviewSection'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'
import { serviceDetails } from '../config/services'

const pageTitle = 'Services | BYI Technologies'
const pageDescription =
  'Explore five integrated engineering services from BYI Technologies — Benchmarking, Class-A Styling, Detailed Design, POC Builds, and Tooling & PPAP — from concept to production.'

export default function ServicesPage() {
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
      <ServicesHeroSection />
      <ServicesOverviewSection />
      <div id="service-list">
        {serviceDetails.map((service, index) => (
          <ServiceDetailSection key={service.slug} service={service} index={index} />
        ))}
      </div>
      <IntegratedWorkflowSection />
      <FinalCtaSection
        eyebrow="04 / Start A Conversation"
        secondaryLabel="Explore all services"
        secondaryHref="#service-list"
      />
    </SiteLayout>
  )
}
