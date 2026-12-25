import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { capabilities } from '../../config/site'
import BrandCTA from '../ui/BrandCTA'
import Reveal from '../ui/Reveal'
import AboutHeroSchematic from '../visuals/AboutHeroSchematic'

export default function AboutHeroSection() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine pb-20 pt-16 text-porcelain sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-40 h-[32rem] w-[32rem] rounded-full bg-ultraviolet/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 right-0 h-[30rem] w-[30rem] rounded-full bg-luminous-mint/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ultraviolet/50 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-luminous-mint">
                <span className="h-2 w-2 rounded-full bg-acid-lime" aria-hidden="true" />
                ABOUT BYI TECHNOLOGIES
                <span className="h-px w-10 bg-luminous-mint/50 sm:w-14" aria-hidden="true" />
              </div>

              <h1
                id="about-hero-heading"
                className="mt-7 font-display text-[clamp(2.6rem,5.8vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-porcelain"
              >
                Where bold design meets{' '}
                <span className="relative inline-block text-acid-lime">
                  production
                  <svg
                    viewBox="0 0 300 16"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full text-ultraviolet"
                  >
                    <path
                      d="M4 11C62 3 132 2 296 8"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                reality.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-porcelain/70 sm:text-lg">
                BYI Technologies is an integrated mobility and product engineering
                partner. We bring benchmarking, Class-A styling, detailed design,
                physical proof-of-concept builds and production preparation into one
                connected workflow — so ambitious ideas reach manufacturing with
                clarity and confidence.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-6">
              <BrandCTA href="#capabilities">Explore Our Capabilities</BrandCTA>
              <Link
                to="#approach"
                className="group inline-flex items-center gap-2 text-sm font-bold text-porcelain transition-colors hover:text-luminous-mint"
              >
                See how we work
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>

            <Reveal delay={0.16} className="mt-12 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-porcelain/50 sm:text-[11px]">
                <span className="uppercase">Mobility Engineering</span>
                <span aria-hidden="true" className="text-luminous-mint/70">
                  /
                </span>
                <span className="uppercase">Product Development</span>
                <span aria-hidden="true" className="text-luminous-mint/70">
                  /
                </span>
                <span className="uppercase">Concept To Production</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <AboutHeroSchematic />
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-porcelain/45 uppercase">
              Capability Index
            </span>
            <ul className="flex flex-wrap gap-2">
              {capabilities.map((capability) => (
                <li key={capability.title}>
                  <Link
                    to="#capabilities"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-porcelain/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-acid-lime/50 hover:text-acid-lime uppercase"
                  >
                    <span className="font-display text-[10px] text-luminous-mint/80">
                      {capability.index}
                    </span>
                    {capability.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
