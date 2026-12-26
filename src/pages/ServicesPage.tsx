import ServicesShowcase from '../components/sections/ServicesShowcase'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'

export default function ServicesPage() {
  return (
    <SiteLayout>
      <ServicesShowcase />
      <FinalCtaSection />
    </SiteLayout>
  )
}