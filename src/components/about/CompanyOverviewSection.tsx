import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import AboutBlueprint from '../visuals/AboutBlueprint'

const connectedArc = [
  {
    index: '01',
    title: 'Reference & Strategy',
    text: 'Benchmarking and teardown studies that establish architecture, targets and opportunity.',
  },
  {
    index: '02',
    title: 'Design & Engineering',
    text: 'Class-A surfaces and parametric CAD developed together with feasibility in view.',
  },
  {
    index: '03',
    title: 'Validation & Handover',
    text: 'Physical POC builds, tooling coordination and PPAP preparation for production.',
  },
]

export default function CompanyOverviewSection() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-luminous-mint/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            eyebrow="Company Overview"
            headingId="overview-heading"
            title={
              <>
                One team connecting design intent to{' '}
                <span className="underline decoration-acid-lime decoration-[6px] underline-offset-[8px] sm:decoration-[8px] sm:underline-offset-[12px]">
                  engineering reality.
                </span>
              </>
            }
          />
          <Reveal delay={0.08} className="max-w-md lg:pb-2">
            <p className="text-base leading-8 text-orbit-aubergine/70">
              BYI Technologies works across the product creation arc — combining
              creative surface development with practical engineering and production
              preparation under one roof.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-5 text-porcelain shadow-[0_32px_80px_-32px_rgba(33,21,43,0.55)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-ultraviolet/25 blur-3xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
                <span className="text-porcelain/70">BYI // Product Creation Arc</span>
                <span className="text-luminous-mint">Integrated Model</span>
              </div>

              <div className="relative mt-4 flex flex-1 items-center">
                <div className="aspect-[7/5] w-full">
                  <AboutBlueprint />
                </div>
              </div>

              <div className="relative mt-5 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                {['Reference', 'Surface & CAD', 'Build & Release'].map((label, index) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 bg-orbit-aubergine/95 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-porcelain/75"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        ['bg-ultraviolet', 'bg-acid-lime', 'bg-luminous-mint'][index]
                      }`}
                    />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-2">
            <Reveal delay={0.08} className="space-y-5 text-base leading-8 text-orbit-aubergine/70">
              <p>
                Our capabilities span the full development journey.{' '}
                <strong className="font-semibold text-orbit-aubergine">Benchmarking</strong>{' '}
                and teardown reveal what the market does and why.{' '}
                <strong className="font-semibold text-orbit-aubergine">Class-A Styling</strong>{' '}
                gives that insight a refined, production-conscious form, while{' '}
                <strong className="font-semibold text-orbit-aubergine">Detailed Design</strong>{' '}
                turns surfaces into engineered, manufacturable geometry.
              </p>
              <p>
                Rather than stopping at digital release, we carry the work into{' '}
                <strong className="font-semibold text-orbit-aubergine">POC Builds</strong>{' '}
                to prove fit, form and function early, then support{' '}
                <strong className="font-semibold text-orbit-aubergine">Tooling &amp; PPAP</strong>{' '}
                so the transition into production is controlled and well understood.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <ol className="divide-y divide-orbit-aubergine/15 border-y border-orbit-aubergine/15">
                {connectedArc.map((item) => (
                  <li key={item.index} className="group flex gap-5 py-5">
                    <span className="font-display text-xs font-bold tracking-[0.16em] text-orbit-aubergine/70">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-orbit-aubergine transition-colors duration-300 group-hover:text-ultraviolet">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-7 text-orbit-aubergine/65">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
