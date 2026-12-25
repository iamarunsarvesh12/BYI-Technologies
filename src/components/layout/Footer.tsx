import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { companyLinks, engineeringServices } from '../../config/site'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-orbit-aubergine text-porcelain"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-ultraviolet/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-luminous-mint/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 sm:px-8 sm:pt-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          <div>
            <Link
              to="/#top"
              aria-label="BYI Technologies — home"
              className="group inline-flex items-baseline font-display text-3xl font-bold tracking-tight"
            >
              BYI
              <span className="text-acid-lime transition-colors duration-300 group-hover:text-luminous-mint">.</span>
            </Link>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-luminous-mint/80">
              Technologies
            </p>
            <p className="mt-6 max-w-sm text-sm leading-7 text-porcelain/65">
              Engineering ideas into reality through integrated mobility
              and product engineering solutions — from concept to production.
            </p>
            <div className="mt-7 flex items-center gap-2" aria-hidden="true">
              <span className="h-1.5 w-8 rounded-full bg-acid-lime" />
              <span className="h-1.5 w-4 rounded-full bg-ultraviolet" />
              <span className="h-1.5 w-4 rounded-full bg-luminous-mint" />
              <span className="h-1.5 w-4 rounded-full bg-hyper-coral" />
            </div>
          </div>

          <nav aria-label="Engineering services">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-acid-lime">
              Engineering Services
            </h2>
            <ul className="mt-6 space-y-3.5">
              {engineeringServices.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-porcelain/75 transition-colors duration-300 hover:text-acid-lime"
                  >
                    <span className="h-1 w-1 rounded-full bg-ultraviolet transition-colors duration-300 group-hover:bg-acid-lime" aria-hidden="true" />
                    {service.label}
                    <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company navigation">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-luminous-mint">
              Explore BYI
            </h2>
            <ul className="mt-6 space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-porcelain/75 transition-colors duration-300 hover:text-luminous-mint"
                  >
                    <span className="h-1 w-1 rounded-full bg-luminous-mint/60 transition-colors duration-300 group-hover:bg-luminous-mint" aria-hidden="true" />
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-porcelain/15 pt-7 text-xs text-porcelain/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} BYI Technologies. All rights reserved.</p>
          <p className="uppercase tracking-[0.18em]">Built beyond the expected.</p>
        </div>
      </div>
    </footer>
  )
}
