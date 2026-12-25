import { ArrowUpRight } from 'lucide-react'
import { industries } from '../../config/site'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import IndustryGlyph from '../visuals/IndustryGlyph'

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative overflow-hidden bg-porcelain py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-hyper-coral/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Industries We Serve"
            headingId="industries-heading"
            title={
              <>
                Built for the products{' '}
                <span className="text-ultraviolet">that move the world.</span>
              </>
            }
            description="Mobility platforms, electrified systems and engineered equipment — supported with the same disciplined workflow."
          />
          <Reveal className="inline-flex shrink-0 items-center gap-2 self-start text-[11px] font-bold uppercase tracking-[0.2em] text-orbit-aubergine/45 lg:self-end">
            Sector Index
            <span className="h-px w-10 bg-luminous-mint" aria-hidden="true" />
            01 — 05
          </Reveal>
        </div>

        <ul className="mt-14 divide-y divide-orbit-aubergine/15 border-y border-orbit-aubergine/15">
          {industries.map((industry, index) => (
            <li key={industry.title}>
              <Reveal delay={index * 0.05}>
                <div className="group relative grid grid-cols-[auto_1fr] items-center gap-5 overflow-hidden px-3 py-7 transition-colors duration-300 hover:bg-acid-lime/15 sm:grid-cols-[auto_1fr_auto] sm:gap-9 sm:px-5 lg:py-9">
                  <span className="font-display text-sm font-bold tracking-[0.16em] text-orbit-aubergine/70">
                    {industry.index}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-bold tracking-tight text-orbit-aubergine transition-colors duration-300 group-hover:text-ultraviolet sm:text-2xl lg:text-3xl">
                        {industry.title}
                      </h3>
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="hidden shrink-0 text-ultraviolet opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:block"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-7 text-orbit-aubergine/60">
                      {industry.description}
                    </p>
                  </div>

                  <div className="col-start-2 text-orbit-aubergine/35 transition-colors duration-300 group-hover:text-ultraviolet sm:col-start-3 sm:w-32">
                    <IndustryGlyph variant={industry.variant} className="h-12 w-28 sm:h-14 sm:w-full" />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
