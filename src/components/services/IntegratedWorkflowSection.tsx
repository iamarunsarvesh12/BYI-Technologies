import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { processStages } from '../../config/site'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ServiceBlueprint from '../visuals/ServiceBlueprint'

const stageHints = [
  'Reference & architecture',
  'Surfaces & highlights',
  'Geometry & validation',
  'Fit, form & function',
  'Tooling & handover',
]

const blueprintNotes = [
  'Deconstruct → map architecture → set targets',
  'Continuous surfaces → highlight review → packaging alignment',
  'Parametric geometry → simulations → release data',
  'Fabricate → fitment checks → design refinement',
  'Tooling package → trials & inspection → production handover',
]

export default function IntegratedWorkflowSection() {
  const [active, setActive] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const stage = processStages[active]
  const total = String(processStages.length).padStart(2, '0')

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="relative overflow-hidden border-t border-orbit-aubergine/10 bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[linear-gradient(to_right,rgba(33,21,43,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(33,21,43,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-ultraviolet/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-luminous-mint/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Integrated Workflow"
            headingId="workflow-heading"
            title={
              <>
                From reference to release —{' '}
                <span className="text-ultraviolet">one connected path.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-orbit-aubergine/70">
              The workflow is deliberately sequential and continuously informed. What is
              learned in teardown shapes the surface, surface intent informs CAD and CAE,
              and digital decisions are proven physically before tooling.
            </p>
          </Reveal>
        </div>

        <div className="mt-14">
          <Reveal>
            <ol aria-label="Workflow stages" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {processStages.map((item, index) => {
                const isActive = index === active
                return (
                  <li key={item.step} className="h-full">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      aria-controls="workflow-panel"
                      className={`group relative flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-orbit-aubergine bg-orbit-aubergine text-porcelain shadow-[0_22px_50px_-24px_rgba(33,21,43,0.65)]'
                          : 'border-orbit-aubergine/12 bg-white/55 text-orbit-aubergine hover:-translate-y-0.5 hover:border-ultraviolet/50 hover:bg-white'
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-3">
                        <span
                          className={`font-display text-xs font-bold tracking-[0.18em] ${
                            isActive ? 'text-acid-lime' : 'text-ultraviolet'
                          }`}
                        >
                          STAGE {item.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                            isActive ? 'bg-acid-lime' : 'bg-orbit-aubergine/20 group-hover:bg-ultraviolet'
                          }`}
                        />
                      </span>
                      <span className="mt-4 block font-display text-lg font-bold tracking-tight">
                        {item.title}
                      </span>
                      <span
                        className={`mt-1.5 block text-xs leading-5 ${
                          isActive ? 'text-porcelain/65' : 'text-orbit-aubergine/60'
                        }`}
                      >
                        {stageHints[index]}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="mt-6">
            <div
              id="workflow-panel"
              aria-live="polite"
              className="relative overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-6 text-porcelain shadow-[0_32px_80px_-32px_rgba(33,21,43,0.55)] sm:p-8 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-ultraviolet/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-luminous-mint/10 blur-3xl"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                <span className="text-porcelain/60">Workflow // Stage Detail</span>
                <span className="text-acid-lime">
                  Stage {stage.step} / {total}
                </span>
              </div>

              <div className="relative mt-5 h-[2px] w-full bg-white/10" aria-hidden="true">
                <motion.div
                  className="h-full bg-gradient-to-r from-acid-lime via-luminous-mint to-ultraviolet"
                  initial={false}
                  animate={{ width: `${((active + 1) / processStages.length) * 100}%` }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stage.step}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mt-7 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-luminous-mint">
                      Stage {stage.step}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl">
                      {stage.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-porcelain/70 sm:text-base">
                      {stage.description}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-porcelain/50">
                        Key Outputs
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {stage.outputs.map((output) => (
                          <li key={output} className="flex items-center gap-2.5 text-sm text-porcelain/80">
                            <span
                              aria-hidden="true"
                              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-acid-lime text-orbit-aubergine"
                            >
                              <Check size={10} strokeWidth={3} />
                            </span>
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-orbit-aubergine/80 p-4 text-porcelain/65 sm:p-5">
                    <div className="flex items-center justify-between gap-3 px-1 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-porcelain/45">
                      <span>Process Blueprint</span>
                      <span className="text-luminous-mint/80">Stage {stage.step}</span>
                    </div>
                    <ServiceBlueprint variant={stage.variant} className="h-52 w-full sm:h-60 lg:h-64" />
                    <p className="mt-3 border-t border-white/10 px-1 pt-3 text-[10px] font-semibold uppercase leading-5 tracking-[0.16em] text-porcelain/45">
                      {blueprintNotes[active]}
                    </p>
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
