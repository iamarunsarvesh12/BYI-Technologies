import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { capabilities } from '../../config/site'
import CapabilityIcon from '../ui/CapabilityIcon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceBlueprint from '../visuals/ServiceBlueprint'

const accents = [
  'text-ultraviolet',
  'text-luminous-mint',
  'text-acid-lime',
  'text-hyper-coral',
  'text-luminous-mint',
]

const spanClasses = [
  'lg:col-span-3',
  'lg:col-span-3',
  'lg:col-span-2',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

export default function CapabilitiesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine py-24 text-porcelain sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-ultraviolet/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-luminous-mint/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Engineering Capabilities"
            headingId="services-heading"
            tone="dark"
            title={
              <>
                Five disciplines.{' '}
                <span className="text-acid-lime">One engineering language.</span>
              </>
            }
            description="From reference analysis to production handover, each capability is built to connect with the next."
          />
          <Reveal className="inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-luminous-mint lg:self-end">
            <span className="h-2 w-2 rounded-full bg-acid-lime" aria-hidden="true" />
            05 Core Services
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {capabilities.map((capability, index) => {
            return (
              <Reveal
                key={capability.title}
                delay={index * 0.06}
                className={`${spanClasses[index]} h-full`}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-acid-lime/50 hover:bg-white/[0.06] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet transition-transform duration-500 group-hover:scale-x-100"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xs font-bold tracking-[0.2em] text-porcelain/45">
                      / {capability.index}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-acid-lime/40">
                      <CapabilityIcon name={capability.icon} className={`${accents[index]} transition-transform duration-300 group-hover:scale-110`} />
                    </span>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-orbit-aubergine/80 p-3 text-porcelain/65 transition-colors duration-300 group-hover:text-acid-lime">
                    <ServiceBlueprint
                      variant={capability.variant}
                      className="h-32 w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-porcelain transition-colors duration-300 group-hover:text-acid-lime sm:text-2xl">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-porcelain/65">
                    {capability.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <Link
                      to={capability.href}
                      aria-label={`Discuss ${capability.title} with BYI`}
                      className="group/link inline-flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-[0.16em] text-luminous-mint transition-colors hover:text-acid-lime"
                    >
                      Discuss this capability
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
