import { philosophyPillars } from '../../config/about'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import PhilosophyBlueprint from '../visuals/PhilosophyBlueprint'

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-ultraviolet/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Engineering Philosophy"
            headingId="philosophy-heading"
            title={
              <>
                Practical engineering,{' '}
                <span className="text-ultraviolet">precise by design.</span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-orbit-aubergine/70">
              Great surfaces mean little if they cannot be built. Our philosophy ties
              creative ambition to tolerances, tooling and repeatable production from
              the very first sketch.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-orbit-aubergine p-7 text-porcelain sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ultraviolet/25 blur-3xl"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.22em]">
                  <span className="text-porcelain/55">Philosophy // Core Belief</span>
                  <span className="text-acid-lime">P / 00</span>
                </div>
                <blockquote className="mt-7 font-display text-[clamp(1.6rem,2.5vw,2.15rem)] font-bold leading-[1.2] tracking-[-0.025em]">
                  &ldquo;Manufacturability is not a final check. It is a{' '}
                  <span className="text-acid-lime">design input</span> from day one.&rdquo;
                </blockquote>
                <p className="mt-5 text-sm leading-7 text-porcelain/65">
                  Every surface, tolerance and interface is developed with the
                  downstream build in mind — so innovation survives the journey to
                  production.
                </p>
              </div>

              <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-orbit-aubergine/80 p-3 text-porcelain/70">
                <PhilosophyBlueprint />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            {philosophyPillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <Reveal key={pillar.index} delay={0.06 * index} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-orbit-aubergine/12 bg-white/55 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ultraviolet/50 hover:bg-white sm:p-8">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-ultraviolet via-luminous-mint to-acid-lime transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orbit-aubergine/10 bg-porcelain transition-colors duration-300 group-hover:border-ultraviolet/30 group-hover:bg-ultraviolet/10">
                        <Icon
                          size={20}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="text-ultraviolet transition-transform duration-300 group-hover:scale-110"
                        />
                      </span>
                      <span className="font-display text-xs font-bold tracking-[0.18em] text-orbit-aubergine/70">
                        / {pillar.index}
                      </span>
                    </div>
                    <h3 className="mt-7 font-display text-xl font-bold tracking-tight text-orbit-aubergine sm:text-2xl">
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
      </div>
    </section>
  )
}
