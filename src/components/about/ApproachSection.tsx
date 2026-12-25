import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { approachSteps } from '../../config/about'
import type { BlueprintVariant } from '../../config/site'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceBlueprint from '../visuals/ServiceBlueprint'

const stepVariants: BlueprintVariant[] = ['benchmarking', 'styling', 'design', 'poc', 'tooling']

export default function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const step = approachSteps[activeStep]
  const variant = stepVariants[activeStep]

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-luminous-mint/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow="Our Approach"
            headingId="approach-heading"
            title={
              <>
                From first concept to{' '}
                <span className="text-ultraviolet">production readiness.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-orbit-aubergine/70">
              Progress is deliberate, not accidental. Each step resolves risk and
              builds evidence for the next — moving the product steadily toward a
              confident production release.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <Reveal>
            <ol className="relative divide-y divide-orbit-aubergine/15 border-y border-orbit-aubergine/15">
              {approachSteps.map((item, index) => {
                const isActive = index === activeStep
                return (
                  <li key={item.index}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-pressed={isActive}
                      aria-controls="approach-panel"
                      className={`group relative flex w-full items-start gap-5 px-4 py-5 text-left transition-colors duration-300 sm:px-5 sm:py-6 ${
                        isActive ? 'bg-orbit-aubergine text-porcelain' : 'hover:bg-acid-lime/15'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-1 transition-colors duration-300 ${
                          isActive ? 'bg-acid-lime' : 'bg-transparent'
                        }`}
                      />
                      <span
                        className={`mt-0.5 font-display text-xs font-bold tracking-[0.18em] transition-colors duration-300 ${
                          isActive ? 'text-acid-lime' : 'text-orbit-aubergine/70'
                        }`}
                      >
                        {item.index}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-display text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl ${
                            isActive
                              ? 'text-porcelain'
                              : 'text-orbit-aubergine group-hover:text-ultraviolet'
                          }`}
                        >
                          {item.title}
                        </span>

                        <AnimatePresence initial={false} mode="wait">
                          {isActive && (
                            <motion.span
                              key={item.index}
                              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              animate={
                                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }
                              }
                              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              transition={{
                                duration: prefersReducedMotion ? 0 : 0.3,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="block overflow-hidden"
                            >
                              <span className="block pt-2 text-sm leading-7 text-porcelain/70">
                                {item.text}
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>

                      <ArrowRight
                        size={18}
                        aria-hidden="true"
                        className={`mt-1 shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'translate-x-0 text-acid-lime opacity-100'
                            : '-translate-x-1 text-orbit-aubergine/70 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                        }`}
                      />
                    </button>
                  </li>
                )
              })}
            </ol>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-orbit-aubergine/70">
              Select a stage to view its engineering blueprint
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              id="approach-panel"
              aria-live="polite"
              className="relative overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-5 text-porcelain shadow-[0_32px_80px_-32px_rgba(33,21,43,0.55)] sm:p-8 lg:sticky lg:top-28"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ultraviolet/25 blur-3xl"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                <span className="text-porcelain/60">Approach // Blueprint</span>
                <span className="text-acid-lime">
                  Step {step.index} / 0{approachSteps.length}
                </span>
              </div>

              <div className="relative mt-5 flex h-[2px] w-full bg-white/10" aria-hidden="true">
                <motion.div
                  className="h-full bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet"
                  initial={false}
                  animate={{ width: `${((activeStep + 1) / approachSteps.length) * 100}%` }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step.index}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mt-5"
                >
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-orbit-aubergine/80 p-4 text-porcelain/65">
                    <ServiceBlueprint variant={variant} className="h-48 w-full sm:h-56" />
                  </div>

                  <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-luminous-mint">
                    Phase {step.index}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-porcelain sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-porcelain/70 sm:text-base">
                    {step.text}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                    {approachSteps.map((marker, index) => (
                      <span
                        key={marker.index}
                        aria-hidden="true"
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          index === activeStep
                            ? 'w-8 bg-acid-lime'
                            : index < activeStep
                              ? 'w-4 bg-luminous-mint/70'
                              : 'w-4 bg-white/15'
                        }`}
                      />
                    ))}
                    <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.18em] text-porcelain/45">
                      Concept → Production
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
