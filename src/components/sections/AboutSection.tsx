import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AboutBlueprint from '../visuals/AboutBlueprint'
import BrandCTA from '../ui/BrandCTA'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const principles = [
  {
    code: 'A / 01',
    title: 'One connected workflow',
    text: 'Styling, engineering and production preparation aligned from the first sketch.',
  },
  {
    code: 'A / 02',
    title: 'Design meets feasibility',
    text: 'Digital surfaces and CAD developed with packaging and manufacturing in view.',
  },
  {
    code: 'A / 03',
    title: 'Proven before tooling',
    text: 'Physical proof-of-concept builds that validate decisions early.',
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 h-96 w-96 rounded-full bg-luminous-mint/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              index="01"
              eyebrow="About BYI"
              headingId="about-heading"
              title={
                <>
                  Engineering that{' '}
                  <span className="underline decoration-acid-lime decoration-[6px] underline-offset-[8px] sm:decoration-[8px] sm:underline-offset-[12px]">
                    connects
                  </span>{' '}
                  every stage.
                </>
              }
            />

            <Reveal delay={0.08} className="mt-8 space-y-5 text-base leading-8 text-orbit-aubergine/70">
              <p>
                BYI Technologies is an integrated mobility and product engineering
                services provider. We work across the full arc of product creation —
                from competitive teardown and Class-A surfacing to detailed CAD,
                physical prototypes and production tooling.
              </p>
              <p>
                Instead of handing work between disconnected teams, we connect design
                intent, engineering validation and manufacturing readiness into one
                coherent path. The result is a cleaner transition from concept to
                production, with fewer surprises along the way.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-9 flex flex-wrap items-center gap-6">
              <BrandCTA href="/#services">Explore Our Capabilities</BrandCTA>
              <Link
                to="/#process"
                className="group inline-flex items-center gap-2 text-sm font-bold text-orbit-aubergine transition-colors hover:text-ultraviolet"
              >
                See our process
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-5 text-porcelain shadow-[0_32px_80px_-28px_rgba(33,21,43,0.5)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ultraviolet/25 blur-3xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                <span className="text-porcelain/70">BYI // Engineering Workspace</span>
                <span className="text-luminous-mint">Surface Study 01</span>
              </div>

              <div className="relative mt-4 aspect-[7/5]">
                <AboutBlueprint />
              </div>

              <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                {['Concept', 'Surface', 'Validation', 'Production'].map((stage, index) => (
                  <span
                    key={stage}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-porcelain/80"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        ['bg-acid-lime', 'bg-ultraviolet', 'bg-luminous-mint', 'bg-hyper-coral'][index]
                      }`}
                    />
                    {stage}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-orbit-aubergine/15 bg-orbit-aubergine/15 sm:grid-cols-3">
          {principles.map((item) => (
            <div key={item.code} className="bg-porcelain p-7 sm:p-8">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-orbit-aubergine/70">
                {item.code}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-orbit-aubergine/65">
                {item.text}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
