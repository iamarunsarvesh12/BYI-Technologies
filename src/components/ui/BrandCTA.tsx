import { useLetsTalk } from '../../context/LetsTalkContext'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface BrandCTAProps {
  href?: string
  onClick?: () => void
  children: ReactNode
  ariaLabel?: string
  className?: string
}

export default function BrandCTA({ href, onClick, children, ariaLabel, className = '' }: BrandCTAProps) {
  const { openModal } = useLetsTalk()
  
  const content = (
    <div className={`group inline-flex items-center gap-3 rounded-full bg-acid-lime px-7 py-4 font-display text-sm font-bold text-orbit-aubergine shadow-[0_14px_34px_-12px_rgba(33,21,43,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(139,92,246,0.5)] sm:text-base ${className}`}>
      {children}
      <ArrowUpRight
        size={18}
        strokeWidth={2.4}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </div>
  )

  if (href) {
    return <a href={href} aria-label={ariaLabel} className="cursor-pointer">{content}</a>
  }

  return (
    <button
      onClick={onClick || openModal}
      aria-label={ariaLabel}
      className="cursor-pointer"
    >
      {content}
    </button>
  )
}
