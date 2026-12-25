import { useEffect } from 'react'
import AboutCapabilitiesSection from '../components/about/AboutCapabilitiesSection'
import AboutHeroSection from '../components/about/AboutHeroSection'
import ApproachSection from '../components/about/ApproachSection'
import CompanyOverviewSection from '../components/about/CompanyOverviewSection'
import PhilosophySection from '../components/about/PhilosophySection'
import VisionMissionSection from '../components/about/VisionMissionSection'
import SiteLayout from '../components/layout/SiteLayout'
import FinalCtaSection from '../components/sections/FinalCtaSection'

export default function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'About | BYI Technologies'
    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <SiteLayout>
      <AboutHeroSection />
      <CompanyOverviewSection />
      <VisionMissionSection />
      <PhilosophySection />
      <AboutCapabilitiesSection />
      <ApproachSection />
      <FinalCtaSection />
    </SiteLayout>
  )
}
