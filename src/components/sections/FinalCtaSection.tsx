import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { talkLink } from '../../config/site'
import BrandCTA from '../ui/BrandCTA'
import Reveal from '../ui/Reveal'

interface FinalCtaSectionProps {
  eyebrow?: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function FinalCtaSection({
  eyebrow = '06 / Start A Conversation',
  secondaryLabel = 'Review our capabilities',
  secondaryHref = '/#services',
}: FinalCtaSectionProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="contact-cta"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-porcelain px-6 pb-20 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-orbit-aubergine px-7 py-16 text-porcelain sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-ultraviolet/30 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-luminous-mint/15 blur-[110px]"
          />

          {/* Engineering orbit motif */}
          <svg
            viewBox="0 0 420 420"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-16 hidden h-[28rem] w-[28rem] opacity-80 lg:block"
          >
            <circle cx="210" cy="210" r="180" fill="none" stroke="#F7F4EE" strokeOpacity="0.1" strokeDasharray="2 8" />
            <circle cx="210" cy="210" r="136" fill="none" stroke="#F7F4EE" strokeOpacity="0.1" />
            <motion.g
              style={{ transformOrigin: '210px 210px' }}
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            >
              <ellipse cx="210" cy="210" rx="180" ry="68" fill="none" stroke="#4DE1C1" strokeOpacity="0.55" strokeWidth="1.2" />
              <circle cx="390" cy="210" r="6" fill="#4DE1C1" />
            </motion.g>
            <motion.g
              style={{ transformOrigin: '210px 210px' }}
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 62, repeat: Infinity, ease: 'linear' }}
            >
              <ellipse cx="210" cy="210" rx="150" ry="58" transform="rotate(55 210 210)" fill="none" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.2" />
              <circle cx="360" cy="210" r="5" fill="#8B5CF6" />
            </motion.g>
            <circle cx="210" cy="210" r="9" fill="#D7FF3F" />
          </svg>

          <div className="relative max-w-2xl">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-luminous-mint">
                <span className="h-2 w-2 rounded-full bg-acid-lime" aria-hidden="true" />
                {eyebrow}
                <span className="h-px w-12 bg-luminous-mint/50" aria-hidden="true" />
              </div>
              <h2
                id="final-cta-heading"
                className="mt-7 font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.04em]"
              >
                Let&apos;s build what{' '}
                <span className="text-acid-lime">comes next.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-porcelain/70 sm:text-lg">
                Have a vehicle, product or system in mind? Bring your engineering
                challenge to BYI — from first sketch through production release.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-6">
              <BrandCTA href={talkLink.href}>Let&apos;s Talk</BrandCTA>
              <Link
                to={secondaryHref}
                className="group inline-flex items-center gap-2 text-sm font-bold text-porcelain transition-colors hover:text-luminous-mint"
              >
                {secondaryLabel}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <div
            aria-hidden="true"
            className="relative mt-14 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-porcelain/45 sm:mt-20"
          >
            <span>SYS // READY</span>
            <span className="h-1 w-8 rounded-full bg-acid-lime" />
            <span>CONCEPT → PRODUCTION</span>
            <span className="hidden h-1 w-4 rounded-full bg-ultraviolet sm:block" />
            <span className="hidden sm:block">DESIGN · VALIDATE · DELIVER</span>
          </div>
        </div>
      </div>
    </section>
  )
}
