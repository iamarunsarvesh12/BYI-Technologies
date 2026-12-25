import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import OrbitSchematic from '../visuals/OrbitSchematic'

const capabilities = [
  'Integrated Mobility',
  'Product Engineering',
  'Concept To Production',
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.1, delayChildren: prefersReducedMotion ? 0 : 0.05 },
    },
  }

  const item: Variants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-porcelain"
    >
      {/* Blueprint grid and ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(33,21,43,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(33,21,43,0.055)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_35%,black_35%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-luminous-mint/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-ultraviolet/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-20"
        >
          <div className="flex flex-col items-start">
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-orbit-aubergine/15 bg-white/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-orbit-aubergine backdrop-blur-sm sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-ultraviolet" aria-hidden="true" />
                BYI TECHNOLOGIES
              </span>
              <span className="h-px w-10 bg-luminous-mint sm:w-16" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orbit-aubergine/50">
                Engineering Systems
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              id="hero-heading"
              className="mt-8 font-display text-[clamp(2.75rem,6.2vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.045em] text-orbit-aubergine sm:mt-10"
            >
              Build{' '}
              <span className="underline decoration-acid-lime decoration-[6px] underline-offset-[10px] sm:decoration-[9px] sm:underline-offset-[14px]">
                Beyond
              </span>
              {' '}
              <span className="block">
                The Expected<span className="text-ultraviolet">.</span>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-base leading-8 text-orbit-aubergine/70 sm:mt-8 sm:text-lg"
            >
              Integrated mobility and product engineering solutions,
              from concept to production.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-5 sm:mt-10">
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full bg-acid-lime px-7 py-4 font-display text-sm font-bold text-orbit-aubergine shadow-[0_14px_34px_-12px_rgba(33,21,43,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(139,92,246,0.5)] sm:text-base"
              >
                Explore Our Capabilities
                <ArrowUpRight
                  size={18}
                  strokeWidth={2.4}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orbit-aubergine/45 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-hyper-coral" aria-hidden="true" />
                Design · Validate · Deliver
              </span>
            </motion.div>

            <motion.ul
              variants={item}
              aria-label="Core disciplines"
              className="mt-14 grid w-full max-w-xl grid-cols-1 gap-4 border-t border-orbit-aubergine/15 pt-6 sm:grid-cols-3 sm:gap-6"
            >
              {capabilities.map((capability, index) => (
                <li key={capability} className="flex items-start gap-3">
                  <span className="font-display text-xs font-bold text-ultraviolet">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-orbit-aubergine/75">
                    {capability}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            variants={item}
            className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
          >
            <OrbitSchematic />
            <div className="absolute -bottom-4 left-4 hidden items-center gap-2.5 rounded-full border border-orbit-aubergine/10 bg-porcelain px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-orbit-aubergine shadow-lg sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-acid-lime ring-2 ring-orbit-aubergine/10" aria-hidden="true" />
              Precision In Motion
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
