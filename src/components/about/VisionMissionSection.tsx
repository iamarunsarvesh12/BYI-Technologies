import { Check, Compass, Target } from 'lucide-react'
import { missionStatement, visionStatement } from '../../config/about'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import VisionBlueprint from '../visuals/VisionBlueprint'

const commitments = [
  'Clarity in every engineering decision',
  'Precision in every surface and interface',
  'Readiness for every production handover',
]

const missionInPractice = [
  'Connected styling and engineering',
  'Physical proof before tooling',
  'Controlled production handover',
]

export default function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="relative isolate overflow-hidden bg-orbit-aubergine py-24 text-porcelain sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 h-[30rem] w-[30rem] rounded-full bg-ultraviolet/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 h-[26rem] w-[26rem] rounded-full bg-luminous-mint/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow="Vision & Mission"
          headingId="vision-mission-heading"
          tone="dark"
          title={
            <>
              Purpose that guides{' '}
              <span className="text-acid-lime">every engineering decision.</span>
            </>
          }
          description="A clear direction for where we are headed, and a disciplined way of working that gets us there."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-luminous-mint/10 blur-3xl"
              />
              <div className="relative flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-acid-lime/40 bg-acid-lime/10 text-acid-lime">
                  <Compass size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-porcelain/40">
                  V / 01
                </span>
              </div>

              <p className="relative mt-8 text-[11px] font-bold uppercase tracking-[0.24em] text-luminous-mint">
                Our Vision
              </p>
              <h3 className="relative mt-4 max-w-xl font-display text-[clamp(1.7rem,2.8vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.03em] text-porcelain">
                {visionStatement}
              </h3>

              <div className="relative mt-8 text-porcelain/75">
                <VisionBlueprint />
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:mt-16">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-acid-lime p-7 text-orbit-aubergine sm:p-10">
              <svg
                viewBox="0 0 360 360"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 text-orbit-aubergine/15"
              >
                <circle cx="180" cy="180" r="164" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="180" cy="180" r="118" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
                <circle cx="180" cy="180" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M180 4v352M4 180h352" stroke="currentColor" strokeWidth="1" />
              </svg>

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-orbit-aubergine/20 bg-orbit-aubergine text-acid-lime">
                    <Target size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-orbit-aubergine/70">
                    M / 02
                  </span>
                </div>

                <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.24em] text-orbit-aubergine/80">
                  Our Mission
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.5rem,2.2vw,1.95rem)] font-bold leading-[1.24] tracking-[-0.02em] text-orbit-aubergine">
                  {missionStatement}
                </h3>
              </div>

              <div className="relative mt-10">
                <p className="border-t border-orbit-aubergine/25 pt-5 text-sm font-semibold leading-6 text-orbit-aubergine/85">
                  Concept → Validation → Production, connected by design.
                </p>
                <ul className="mt-5 space-y-2.5">
                  {missionInPractice.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-orbit-aubergine/90"
                    >
                      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orbit-aubergine text-acid-lime">
                        <Check size={10} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-8">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {commitments.map((commitment, index) => (
              <li
                key={commitment}
                className="flex items-center gap-3 bg-orbit-aubergine px-6 py-5 text-sm font-medium text-porcelain/75"
              >
                <span
                  aria-hidden="true"
                  className={`font-display text-[11px] font-bold tracking-[0.18em] ${
                    ['text-acid-lime', 'text-luminous-mint', 'text-hyper-coral'][index]
                  }`}
                >
                  0{index + 1}
                </span>
                {commitment}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
