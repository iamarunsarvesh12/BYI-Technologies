import { useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import TopNav from './TopNav'
import Footer from './Footer'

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
    <div className="min-h-screen bg-porcelain">
      <ScrollManager />
      <TopNav />
      <main className="max-w-7xl mx-auto px-6 py-12">
        {children}
        <Footer />
      </main>
    </div>
  )
}
