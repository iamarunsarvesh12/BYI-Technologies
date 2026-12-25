import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceDetails } from '../../config/services'
import BrandCTA from '../ui/BrandCTA'
import Reveal from '../ui/Reveal'
import ServicesHeroSchematic from '../visuals/ServicesHeroSchematic'

const heroDescriptors = ['Reference-led', 'Surface to structure', 'Proven before tooling']

export default function ServicesHeroSection() {
  return (
    <section
      id="services-hero"
      aria-labelledby="services-hero-heading"
      className="relative isolate overflow-hidden bg-porcelain pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      {/* Blueprint grid and ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(33,21,43,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(33,21,43,0.055)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_35%,black_35%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-luminous-mint/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-ultraviolet/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 xl:gap-16">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-orbit-aubergine/70">
                <span className="h-2 w-2 rounded-full bg-ultraviolet" aria-hidden="true" />
                Services // Integrated Engineering
                <span className="h-px w-10 bg-ultraviolet/40 sm:w-14" aria-hidden="true" />
              </div>

              <h1
                id="services-hero-heading"
                className="mt-7 font-display text-[clamp(2.55rem,5.4vw,4.75rem)] font-bold leading-[0.99] tracking-[-0.042em] text-orbit-aubergine"
              >
                From teardown to{' '}
                <span className="underline decoration-acid-lime decoration-[6px] underline-offset-[8px] sm:decoration-[9px] sm:underline-offset-[13px]">
                  production release.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-orbit-aubergine/70 sm:text-lg">
                Five integrated engineering services that carry a product from reference
                study to production handover — shaped by evidence, engineered for
                manufacturability and proven before tooling.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-6">
              <BrandCTA href="#service-list">Explore Our Services</BrandCTA>
              <Link
                to="#workflow"
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-orbit-aubergine transition-colors hover:text-ultraviolet"
              >
                See the integrated workflow
                <ArrowDownRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </Reveal>

            <Reveal delay={0.16} className="mt-10 border-t border-orbit-aubergine/15 pt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-orbit-aubergine/60 sm:text-[11px]">
                {heroDescriptors.map((descriptor, index) => (
                  <span key={descriptor} className="inline-flex items-center gap-6">
                    {descriptor}
                    {index < heroDescriptors.length - 1 && (
                      <span aria-hidden="true" className="text-ultraviolet/60">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <ServicesHeroSchematic />
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-4 border-t border-orbit-aubergine/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-orbit-aubergine/60">
              Service Index
            </span>
            <ul className="flex flex-wrap gap-2">
              {serviceDetails.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`#${service.slug}`}
                    aria-label={`Go to ${service.title} service details`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-orbit-aubergine/12 bg-white/60 px-4 py-2 text-xs font-semibold text-orbit-aubergine/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-ultraviolet/50 hover:text-orbit-aubergine"
                  >
                    <span className="font-display text-[10px] font-bold text-ultraviolet">
                      {service.index}
                    </span>
                    {service.title}
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-orbit-aubergine/35 transition-colors duration-300 group-hover:text-ultraviolet"
                    />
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
