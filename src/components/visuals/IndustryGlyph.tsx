import type { IndustryVariant } from '../../config/site'

interface IndustryGlyphProps {
  variant: IndustryVariant
  className?: string
}

export default function IndustryGlyph({ variant, className = '' }: IndustryGlyphProps) {
  return (
    <svg viewBox="0 0 96 56" fill="none" aria-hidden="true" className={className}>
      <path d="M4 48h88" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 3" />

      {variant === 'vehicles' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M12 40V28l14-3 10-11h28l12 11 10 3v12z" />
          <path d="M36 25h26l-6-8H40z" stroke="#8B5CF6" />
          <circle cx="28" cy="40" r="6" stroke="#D7FF3F" />
          <circle cx="72" cy="40" r="6" stroke="#D7FF3F" />
          <path d="M16 18h64" stroke="#4DE1C1" strokeOpacity="0.7" strokeDasharray="3 3" />
        </g>
      )}

      {variant === 'ev' && (
        <g strokeWidth="1.4">
          <rect x="16" y="20" width="46" height="24" rx="2" stroke="currentColor" />
          <path d="M62 26h5v12h-5M21 20v-4h10M44 16h10v4" stroke="currentColor" strokeOpacity="0.65" />
          <path d="M44 23l-9 11h8l-3 9 10-13h-8z" stroke="#D7FF3F" strokeLinejoin="round" />
          <path d="M74 18a16 16 0 0 1 0 28" stroke="#4DE1C1" strokeDasharray="3 3" />
          <path d="M80 22a11 11 0 0 1 0 20" stroke="#8B5CF6" />
        </g>
      )}

      {variant === 'two-wheeler' && (
        <g strokeWidth="1.4">
          <circle cx="24" cy="40" r="9" stroke="#D7FF3F" />
          <circle cx="74" cy="40" r="9" stroke="#D7FF3F" />
          <path d="M24 40l18-18h18l14 18M42 22l12 18H24M60 22l6-7h8" stroke="currentColor" strokeLinejoin="round" />
          <path d="M42 22h18" stroke="#8B5CF6" />
        </g>
      )}

      {variant === 'heavy' && (
        <g strokeWidth="1.4" strokeLinejoin="round">
          <circle cx="28" cy="40" r="10" stroke="#D7FF3F" />
          <circle cx="72" cy="40" r="6" stroke="#4DE1C1" />
          <path d="M28 40l14-18h22v18M52 22V12h16l4 10M20 30l-8-8v-6" stroke="currentColor" />
          <path d="M56 16h10" stroke="#8B5CF6" />
          <path d="M78 28h12v12" stroke="currentColor" strokeOpacity="0.6" />
        </g>
      )}

      {variant === 'industrial' && (
        <g strokeWidth="1.4">
          <rect x="18" y="24" width="36" height="22" stroke="currentColor" />
          <path d="M18 30h36M26 24v22M46 24v22" stroke="currentColor" strokeOpacity="0.35" />
          <circle cx="70" cy="34" r="12" stroke="#8B5CF6" />
          <circle cx="70" cy="34" r="5" stroke="#D7FF3F" />
          <path d="M70 18v4M70 46v4M54 34h4M82 34h4" stroke="#4DE1C1" />
        </g>
      )}
    </svg>
  )
}
