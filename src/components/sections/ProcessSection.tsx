import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { processStages } from '../../config/site'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceBlueprint from '../visuals/ServiceBlueprint'

export default function ProcessSection() {
  const [active, setActive] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const stage = processStages[active]

  const goTo = (index: number) => {
    setActive((index + processStages.length) % processStages.length)
  }

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine py-24 text-porcelain sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-ultraviolet/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 h-[26rem] w-[26rem] rounded-full bg-luminous-mint/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Our Engineering Process"
          headingId="process-heading"
          tone="dark"
          title={
            <>
              A five-stage path{' '}
              <span className="text-acid-lime">from idea to release.</span>
            </>
          }
          description="Select a stage to explore how concept, digital engineering, physical validation and production readiness connect."
        />

        <Reveal delay={0.08} className="mt-14">
          <div className="overflow-hidden rounded-t-[1.5rem] border border-b-0 border-white/10 bg-white/[0.03] p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {processStages.map((item, index) => {
                const isActive = index === active
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    aria-controls="process-panel"
                    className={`group relative flex flex-col items-start rounded-xl border px-4 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-acid-lime/60 bg-acid-lime text-orbit-aubergine shadow-[0_10px_30px_-12px_rgba(215,255,63,0.45)]'
                        : 'border-white/10 bg-orbit-aubergine/60 text-porcelain/75 hover:border-luminous-mint/50 hover:text-porcelain'
                    }`}
                  >
                    <span
                      className={`font-display text-[11px] font-bold tracking-[0.2em] ${
                        isActive ? 'text-orbit-aubergine/60' : 'text-luminous-mint'
                      }`}
                    >
                      STAGE {item.step}
                    </span>
                    <span className="mt-2 font-display text-sm font-bold leading-snug sm:text-base">
                      {item.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute right-3 top-3 h-2 w-2 rounded-full transition-colors duration-300 ${
                        isActive ? 'bg-orbit-aubergine' : 'bg-white/20 group-hover:bg-luminous-mint'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div className="mt-3 h-[2px] w-full bg-white/10" aria-hidden="true">
              <motion.div
                className="h-full bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet"
                initial={false}
                animate={{ width: `${((active + 1) / processStages.length) * 100}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div
            id="process-panel"
            aria-live="polite"
            className="overflow-hidden rounded-b-[1.5rem] border border-white/10 bg-white/[0.035]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage.step}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-12"
              >
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-luminous-mint">
                      <span className="h-2 w-2 rounded-full bg-acid-lime" aria-hidden="true" />
                      Phase {stage.step} / 05
                    </div>
                    <h3 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.035em] text-porcelain">
                      {stage.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-8 text-porcelain/70">
                      {stage.description}
                    </p>

                    <div className="mt-8">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-acid-lime">
                        Key Outputs
                      </p>
                      <ul className="mt-4 space-y-3">
                        {stage.outputs.map((output) => (
                          <li key={output} className="flex items-center gap-3 text-sm text-porcelain/80">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-luminous-mint/40 text-luminous-mint">
                              <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                            </span>
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => goTo(active - 1)}
                      aria-label="Previous process stage"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-porcelain transition-colors hover:border-acid-lime hover:text-acid-lime"
                    >
                      <ArrowLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(active + 1)}
                      aria-label="Next process stage"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-porcelain transition-colors hover:border-acid-lime hover:text-acid-lime"
                    >
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <span className="ml-2 font-display text-xs font-bold tracking-[0.2em] text-porcelain/40">
                      {stage.step} / 05
                    </span>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-orbit-aubergine p-5 text-porcelain/70 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ultraviolet/20 blur-3xl"
                  />
                  <div className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em]">
                    <span className="text-porcelain/55">Stage Blueprint</span>
                    <span className="text-acid-lime">{stage.step} · {stage.title}</span>
                  </div>
                  <div className="relative mt-5 flex items-center justify-center rounded-xl border border-white/10 bg-orbit-aubergine/80 p-4">
                    <ServiceBlueprint variant={stage.variant} className="h-48 w-full sm:h-56" />
                  </div>
                  <div className="relative mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-luminous-mint/80">
                    <span className="h-1.5 w-6 rounded-full bg-acid-lime" aria-hidden="true" />
                    <span className="h-1.5 w-4 rounded-full bg-ultraviolet" aria-hidden="true" />
                    <span className="h-1.5 w-4 rounded-full bg-luminous-mint" aria-hidden="true" />
                    <span className="ml-2">Digital · Physical · Production</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
