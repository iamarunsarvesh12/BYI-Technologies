import { ArrowDownRight, ArrowUpRight, MoveRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ServiceAccent } from '../../config/services'
import { serviceDetails } from '../../config/services'
import { processStages } from '../../config/site'
import CapabilityIcon from '../ui/CapabilityIcon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const accentIcons: Record<ServiceAccent, string> = {
  ultraviolet: 'text-ultraviolet',
  'luminous-mint': 'text-luminous-mint',
  'acid-lime': 'text-acid-lime',
  'hyper-coral': 'text-hyper-coral',
}

export default function ServicesOverviewSection() {
  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine py-24 text-porcelain sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-32 h-[28rem] w-[28rem] rounded-full bg-ultraviolet/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 h-[26rem] w-[26rem] rounded-full bg-luminous-mint/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Services Overview"
            headingId="services-overview-heading"
            tone="dark"
            title={
              <>
                Five capabilities.{' '}
                <span className="text-acid-lime">One connected engineering thread.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-porcelain/70">
              Each service can stand alone when you need a focused engineering partner —
              and each is built to connect with the next, so insight from one stage
              carries cleanly into the next.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {serviceDetails.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 0.05}
              className={`bg-orbit-aubergine ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <Link
                to={`#${service.slug}`}
                aria-label={`Explore ${service.title} service details`}
                className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-white/[0.035] lg:p-5 xl:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-white/25">
                    <CapabilityIcon name={service.icon} className={accentIcons[service.accent]} />
                  </span>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-porcelain/45">
                    / {service.index}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-porcelain transition-colors duration-300 group-hover:text-acid-lime xl:text-[1.35rem]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-porcelain/65">{service.description}</p>

                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-luminous-mint transition-colors duration-300 group-hover:text-acid-lime">
                  Explore service
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-ultraviolet/20 blur-3xl"
            />

            <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-luminous-mint">
                  <span className="h-1.5 w-1.5 rounded-full bg-acid-lime" aria-hidden="true" />
                  Complete Engineering Workflow
                </p>
                <p className="mt-3 text-sm leading-7 text-porcelain/65">
                  Teardown insight shapes the surface. Surface intent informs CAD and CAE.
                  Digital designs become physical prototypes, then production tooling and
                  PPAP documentation — one connected path from reference to release.
                </p>
              </div>

              <Link
                to="#workflow"
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm font-bold text-porcelain transition-colors hover:text-acid-lime lg:self-auto"
              >
                Step through the workflow
                <ArrowDownRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </div>

            <ol
              aria-label="Complete engineering workflow"
              className="relative mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-3"
            >
              {processStages.map((stage, index) => (
                <li key={stage.step} className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-orbit-aubergine/70 px-4 py-2.5 text-sm font-semibold text-porcelain/85">
                    <span className="font-display text-[10px] font-bold tracking-[0.16em] text-acid-lime">
                      {stage.step}
                    </span>
                    {stage.title}
                  </span>
                  {index < processStages.length - 1 && (
                    <MoveRight
                      size={16}
                      aria-hidden="true"
                      className="hidden shrink-0 text-luminous-mint/60 sm:block"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
