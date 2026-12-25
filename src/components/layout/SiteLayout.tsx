import { useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const behavior = prefersReducedMotion ? 'instant' : 'smooth'

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior })
        return
      }

      let frame = 0
      let attempts = 0

      const scrollToTarget = () => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' })
          return
        }
        // Lazy-loaded routes may not have mounted their anchors yet.
        if (attempts < 90) {
          attempts += 1
          frame = requestAnimationFrame(scrollToTarget)
        }
      }

      frame = requestAnimationFrame(scrollToTarget)
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, prefersReducedMotion])

  return null
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
