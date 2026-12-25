import { Check } from 'lucide-react'
import type { ServiceAccent, ServiceDetail } from '../../config/services'
import BrandCTA from '../ui/BrandCTA'
import CapabilityIcon from '../ui/CapabilityIcon'
import Reveal from '../ui/Reveal'
import ServiceDetailVisual from '../visuals/ServiceDetailVisual'

const accentStyles: Record<ServiceAccent, { icon: string; dot: string }> = {
  ultraviolet: { icon: 'text-ultraviolet', dot: 'bg-ultraviolet' },
  'luminous-mint': { icon: 'text-luminous-mint', dot: 'bg-luminous-mint' },
  'acid-lime': { icon: 'text-acid-lime', dot: 'bg-acid-lime' },
  'hyper-coral': { icon: 'text-hyper-coral', dot: 'bg-hyper-coral' },
}

interface ServiceDetailSectionProps {
  service: ServiceDetail
  index: number
}

export default function ServiceDetailSection({ service, index }: ServiceDetailSectionProps) {
  const isDark = service.theme === 'dark'
  const visualFirst = index % 2 === 0
  const accent = accentStyles[service.accent]

  const headingColor = isDark ? 'text-porcelain' : 'text-orbit-aubergine'
  const bodyColor = isDark ? 'text-porcelain/70' : 'text-orbit-aubergine/70'
  const listColor = isDark ? 'text-porcelain/80' : 'text-orbit-aubergine/80'
  const mutedColor = isDark ? 'text-porcelain/55' : 'text-orbit-aubergine/60'
  const dividerColor = isDark ? 'border-white/10' : 'border-orbit-aubergine/12'
  const labelColor = isDark ? 'text-luminous-mint' : 'text-orbit-aubergine'
  const valueLabelColor = isDark ? 'text-acid-lime' : 'text-ultraviolet'

  const visualOrder = visualFirst ? 'lg:order-1' : 'lg:order-2'
  const contentOrder = visualFirst ? 'lg:order-2' : 'lg:order-1'

  const frameClasses = isDark
    ? 'border-white/10 bg-porcelain text-orbit-aubergine shadow-[0_36px_90px_-36px_rgba(0,0,0,0.65)]'
    : 'border-orbit-aubergine/10 bg-orbit-aubergine text-porcelain shadow-[0_36px_90px_-36px_rgba(33,21,43,0.5)]'
  const frameRule = isDark ? 'border-orbit-aubergine/12' : 'border-white/10'
  const frameLabel = isDark ? 'text-orbit-aubergine/70' : 'text-porcelain/65'
  const frameMuted = isDark ? 'text-orbit-aubergine/55' : 'text-porcelain/50'
  const frameAccent = isDark ? 'text-ultraviolet' : 'text-acid-lime'

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-heading`}
      className={`relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 ${
        isDark ? 'bg-orbit-aubergine text-porcelain' : 'bg-porcelain'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-16 h-96 w-96 rounded-full blur-[120px] ${
          visualFirst ? '-right-40' : '-left-40'
        } ${isDark ? 'bg-ultraviolet/20' : 'bg-luminous-mint/10'}`}
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
          <Reveal
            className={`min-w-0 lg:col-span-6 lg:row-start-1 ${visualOrder} ${
              visualFirst ? 'lg:col-start-1' : 'lg:col-start-7'
            }`}
          >
            <div className={`relative isolate overflow-hidden rounded-[2rem] border p-4 sm:p-6 ${frameClasses}`}>
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl ${
                  isDark ? 'bg-luminous-mint/15' : 'bg-ultraviolet/25'
                }`}
              />

              <div className={`relative flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] ${frameLabel}`}>
                <span>Drawing // {service.drawingTitle}</span>
                <span className={frameAccent}>{service.index} / 05</span>
              </div>

              <div className={`relative mt-4 overflow-hidden rounded-2xl border ${frameRule}`}>
                <ServiceDetailVisual
                  variant={service.variant}
                  tone={isDark ? 'light' : 'dark'}
                  className="block h-auto w-full"
                />
              </div>

              <div className={`relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[10px] font-semibold uppercase tracking-[0.15em] ${frameRule} ${frameMuted}`}>
                <span>{service.drawingLeft}</span>
                <span>{service.drawingRight}</span>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className={`min-w-0 lg:col-span-6 lg:row-start-1 ${contentOrder} ${
              visualFirst ? 'lg:col-start-7' : 'lg:col-start-1'
            }`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] ${
                  isDark ? 'bg-acid-lime text-orbit-aubergine' : 'bg-orbit-aubergine text-acid-lime'
                }`}
              >
                Service {service.index}
              </span>
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                  isDark ? 'border-white/12 bg-white/[0.04]' : 'border-orbit-aubergine/12 bg-white/60'
                }`}
              >
                <CapabilityIcon name={service.icon} className={accent.icon} />
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${mutedColor}`}>
                {service.tag}
              </span>
            </div>

            <h2
              id={`${service.slug}-heading`}
              className={`mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] ${headingColor}`}
            >
              {service.title}
            </h2>

            <p className={`mt-5 text-base leading-8 sm:text-lg ${bodyColor}`}>
              {service.description}
            </p>

            <div className={`mt-8 grid gap-7 border-t pt-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 ${dividerColor}`}>
              <div>
                <h3 className={`text-[11px] font-bold uppercase leading-5 tracking-[0.2em] ${labelColor}`}>
                  Key Engineering Activities
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.activities.map((activity) => (
                    <li key={activity} className={`flex items-start gap-2.5 text-sm leading-6 ${listColor}`}>
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                      />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={`text-[11px] font-bold uppercase leading-5 tracking-[0.2em] ${labelColor}`}>
                  Deliverables
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable} className={`flex items-start gap-2.5 text-sm leading-6 ${listColor}`}>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isDark ? 'bg-acid-lime text-orbit-aubergine' : 'bg-orbit-aubergine text-acid-lime'
                        }`}
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={`mt-8 border-l-2 pl-5 ${isDark ? 'border-acid-lime' : 'border-ultraviolet'}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${valueLabelColor}`}>
                Customer Value
              </p>
              <p className={`mt-2 text-sm leading-7 ${isDark ? 'text-porcelain/75' : 'text-orbit-aubergine/75'}`}>
                {service.value}
              </p>
            </div>

            <div className="mt-8">
              <BrandCTA href="/#contact" ariaLabel={`Discuss ${service.title} with BYI`}>
                {service.ctaLabel}
              </BrandCTA>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
