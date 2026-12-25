import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  index?: string
  headingId?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  index,
  headingId,
  tone = 'light',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <Reveal
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
          align === 'center' ? 'justify-center' : ''
        } ${isDark ? 'text-luminous-mint' : 'text-orbit-aubergine/80'}`}
      >
        {index && (
          <span
            className={`inline-flex h-7 items-center rounded-full px-2.5 font-display text-[11px] ${
              isDark ? 'bg-acid-lime text-orbit-aubergine' : 'bg-orbit-aubergine text-acid-lime'
            }`}
          >
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
        <span
          aria-hidden="true"
          className={`h-px w-10 sm:w-14 ${isDark ? 'bg-luminous-mint/50' : 'bg-ultraviolet/40'}`}
        />
      </div>

      <h2
        id={headingId}
        className={`mt-6 font-display text-[clamp(2.1rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] ${
          isDark ? 'text-porcelain' : 'text-orbit-aubergine'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-6 text-base leading-8 sm:text-lg ${
            isDark ? 'text-porcelain/70' : 'text-orbit-aubergine/70'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
