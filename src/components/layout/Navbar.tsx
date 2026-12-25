import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks, talkLink } from '../../config/site'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-orbit-aubergine/10 bg-porcelain/90 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-10"
      >
        <Link
          to="/#top"
          aria-label="BYI Technologies — home"
          className="group inline-flex items-baseline font-display text-2xl font-bold tracking-tight sm:text-[1.7rem]"
        >
          BYI
          <span className="text-ultraviolet transition-colors duration-300 group-hover:text-hyper-coral">.</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = link.href === location.pathname
            return (
              <li key={link.label}>
                <Link
                  to={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative inline-block py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-orbit-aubergine' : 'text-orbit-aubergine/80 hover:text-orbit-aubergine'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-ultraviolet transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <Link
          to={talkLink.href}
          className="group hidden items-center gap-2 rounded-full bg-acid-lime px-5 py-2.5 text-sm font-bold text-orbit-aubergine shadow-[0_0_0_1px_rgba(33,21,43,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(139,92,246,0.55)] md:inline-flex"
        >
          {talkLink.label}
          <ArrowUpRight
            size={16}
            strokeWidth={2.4}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orbit-aubergine/15 bg-white/60 text-orbit-aubergine transition-colors duration-300 hover:border-ultraviolet hover:text-ultraviolet md:hidden"
        >
          {menuOpen ? <X size={22} strokeWidth={2} aria-hidden="true" /> : <Menu size={22} strokeWidth={2} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-orbit-aubergine text-porcelain md:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-6 py-6 sm:px-8">
              <ul className="flex flex-col divide-y divide-white/10">
                {navLinks.map((link, index) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex items-center justify-between py-4 font-display text-lg font-medium transition-colors hover:text-acid-lime ${
                        link.href === location.pathname ? 'text-acid-lime' : 'text-porcelain'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-sans text-xs font-semibold text-luminous-mint/80">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" className="text-ultraviolet transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                to={talkLink.href}
                onClick={() => setMenuOpen(false)}
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-acid-lime px-6 py-3.5 font-display text-base font-bold text-orbit-aubergine transition-transform duration-300 hover:-translate-y-0.5"
              >
                {talkLink.label}
                <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
