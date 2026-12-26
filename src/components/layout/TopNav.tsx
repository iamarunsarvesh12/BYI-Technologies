import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useLetsTalk } from '../../context/LetsTalkContext'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Services', href: 'services' },
  { label: 'Industries', href: 'industries' },
  { label: 'Careers', href: 'careers' },
  { label: 'Blog', href: 'blog' },
  { label: 'Contact', href: 'contact' }
]

export default function TopNav() {
  const { openModal } = useLetsTalk()
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-25% 0px -55% 0px' }
    )

    navLinks.forEach((link) => {
      const element = document.getElementById(link.href)
      if (element) observer.observe(element)
    })

    const handleScroll = () => {
      if (window.scrollY < 120) setActiveSection('home')
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#21152B]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight text-porcelain">
          BYI<span className="text-acid-lime">.</span>
        </Link>
        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => document.getElementById(link.href)?.scrollIntoView({ behavior: 'smooth' })}
              className={`relative px-4 py-2 text-sm font-medium transition ${
                activeSection === link.href ? 'text-[#21152B]' : 'text-porcelain'
              }`}
            >
              {activeSection === link.href && (
                <motion.div
                  layoutId="activeNavPill"
                  className="absolute inset-0 rounded-full bg-[#D7FF3F]"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </button>
          ))}
        </nav>
        <button onClick={openModal} className="rounded-full border border-[#D7FF3F] px-5 py-2 text-sm font-bold text-[#D7FF3F] transition hover:bg-[#D7FF3F] hover:text-[#21152B]">
          Let's Talk
        </button>
      </div>
    </header>
  )
}