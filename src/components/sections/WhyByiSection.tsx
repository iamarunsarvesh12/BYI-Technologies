import { FlaskConical, Route, ShieldCheck, Workflow, type LucideIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const pillars: Array<{
  index: string
  title: string
  text: string
  icon: LucideIcon
  accent: string
}> = [
  {
    index: '02',
    title: 'End-to-End Workflow',
    text: 'A single connected path from reference teardown through styling, CAD, prototypes and handover.',
    icon: Route,
    accent: 'text-ultraviolet',
  },
  {
    index: '03',
    title: 'Prototype & Validate',
    text: 'Physical POC builds that put fit, form and function to the test before tooling commitments.',
    icon: FlaskConical,
    accent: 'text-hyper-coral',
  },
  {
    index: '04',
    title: 'Production Readiness',
    text: 'Tooling packages and PPAP discipline structured for a controlled transition to manufacturing.',
    icon: ShieldCheck,
    accent: 'text-ultraviolet',
  },
]

const flow = ['Concept', 'Surface & CAD', 'POC Build', 'Production']

export default function WhyByiSection() {
  return (
    <section
      id="why-byi"
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Why BYI"
          headingId="why-heading"
          title={
            <>
              One partner.{' '}
              <span className="underline decoration-acid-lime decoration-[6px] underline-offset-[8px] sm:decoration-[8px] sm:underline-offset-[12px]">
                Every discipline.
              </span>
            </>
          }
          description="Engineering depth and creative surface development under one roof — connected by a shared path to production."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-6">
          <Reveal className="lg:col-span-3">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-orbit-aubergine p-7 text-porcelain sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-luminous-mint/15 blur-[100px]"
              />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-acid-lime/40 bg-acid-lime/10 text-acid-lime">
                    <Workflow size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="mt-5 block font-display text-xs font-bold tracking-[0.2em] text-luminous-mint">
                    01 / INTEGRATED ENGINEERING
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    Integrated engineering, not isolated handoffs.
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-porcelain/70 sm:text-base">
                    Styling, CAD & CAE, prototyping and tooling speak the same language at
                    BYI. Keeping these disciplines connected reduces translation loss and
                    keeps design intent intact all the way to production.
                  </p>
                </div>

                <div className="relative">
                  <div className="relative mb-6 h-[2px] w-full bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet" aria-hidden="true" />
                  <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {flow.map((step, index) => (
                      <li key={step} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute -top-[31px] left-0 h-3 w-3 rounded-full ring-4 ring-orbit-aubergine ${
                            ['bg-acid-lime', 'bg-ultraviolet', 'bg-luminous-mint', 'bg-hyper-coral'][index]
                          }`}
                        />
                        <span className="font-display text-[11px] font-bold tracking-[0.16em] text-porcelain/40">
                          0{index + 1}
                        </span>
                        <p className="mt-1.5 font-display text-sm font-bold text-porcelain">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </Reveal>

          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <Reveal key={pillar.title} delay={index * 0.07}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-orbit-aubergine/15 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ultraviolet/50 hover:bg-white sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-ultraviolet to-luminous-mint transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orbit-aubergine/10 bg-porcelain">
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" className={`${pillar.accent} transition-transform duration-300 group-hover:scale-110`} />
                    </span>
                    <span className="font-display text-xs font-bold tracking-[0.18em] text-orbit-aubergine/35">
                      / {pillar.index}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-orbit-aubergine/65">
                    {pillar.text}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
