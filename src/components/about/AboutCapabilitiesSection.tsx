import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { capabilities } from '../../config/site'
import CapabilityIcon from '../ui/CapabilityIcon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceBlueprint from '../visuals/ServiceBlueprint'

const accents = ['text-ultraviolet', 'text-luminous-mint', 'text-acid-lime', 'text-hyper-coral', 'text-luminous-mint']

export default function AboutCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine py-24 text-porcelain sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-ultraviolet/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-[26rem] w-[26rem] rounded-full bg-luminous-mint/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Our Capabilities"
            headingId="capabilities-heading"
            tone="dark"
            title={
              <>
                Five capabilities.{' '}
                <span className="text-acid-lime">One continuous thread.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-porcelain/70">
              Each capability stands on its own — and becomes stronger because it
              connects directly to the next stage of product development.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {capabilities.map((capability, index) => {
            const isEven = index % 2 === 0
            return (
              <Reveal key={capability.title} delay={index * 0.04}>
                <article className="group grid items-center gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
                  <div
                    className={`lg:row-start-1 lg:col-span-7 ${
                      isEven ? 'lg:col-start-1' : 'lg:col-start-6'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-acid-lime/40">
                        <CapabilityIcon
                          name={capability.icon}
                          className={`${accents[index]} transition-transform duration-300 group-hover:scale-110`}
                        />
                      </span>
                      <span className="font-display text-xs font-bold tracking-[0.2em] text-porcelain/45">
                        CAPABILITY / {capability.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-porcelain transition-colors duration-300 group-hover:text-acid-lime sm:text-3xl">
                      {capability.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-porcelain/65 sm:text-base">
                      {capability.description}
                    </p>

                    <Link
                      to={capability.href}
                      aria-label={`Discuss ${capability.title} with BYI`}
                      className="group/link mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-luminous-mint transition-colors hover:text-acid-lime"
                    >
                      Discuss this capability
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:row-start-1 lg:col-span-4 ${
                      isEven ? 'lg:col-start-9' : 'lg:col-start-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-orbit-aubergine/70 p-4 text-porcelain/60 transition-all duration-300 group-hover:border-acid-lime/40 group-hover:text-acid-lime">
                      <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-porcelain/40">
                        <span>Blueprint</span>
                        <span className="text-luminous-mint/80">{capability.index} / 05</span>
                      </div>
                      <ServiceBlueprint
                        variant={capability.variant}
                        className="h-40 w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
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
