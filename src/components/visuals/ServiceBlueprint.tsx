import { useId } from 'react'
import type { CapabilityDetail, ProcessStage } from '../../config/site'

type Variant = CapabilityDetail['variant'] | ProcessStage['variant']

interface ServiceBlueprintProps {
  variant: Variant
  className?: string
}

export default function ServiceBlueprint({ variant, className = '' }: ServiceBlueprintProps) {
  const gridId = `service-grid-${useId().replace(/:/g, '')}`

  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="240" height="140" fill={`url(#${gridId})`} />
      <path d="M12 12h10M12 12v10M228 128h-10M228 128v-10" stroke="#4DE1C1" strokeOpacity="0.7" strokeWidth="1.2" />

      {variant === 'benchmarking' && (
        <g>
          <rect x="36" y="44" width="168" height="52" rx="4" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M36 66h168M36 84h168M90 44v52M150 44v52" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d="M36 34v-8h168v8M36 26h168" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          <path d="M44 26l6-4 6 4M190 26l6-4 6 4" stroke="#D7FF3F" strokeWidth="1.2" />
          <circle cx="90" cy="66" r="3.5" fill="#4DE1C1" />
          <circle cx="150" cy="84" r="3.5" fill="#E95D8F" />
          <path d="M90 66l22-24h34M150 84l-18 22h-40" stroke="#4DE1C1" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 3" />
          <text x="96" y="39" fill="currentColor" fillOpacity="0.55" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">REF / MAP</text>
        </g>
      )}

      {variant === 'teardown' && (
        <g>
          <path d="M48 96 120 34l72 62" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M62 96h116v16H62z" stroke="currentColor" strokeOpacity="0.45" />
          <path d="M84 78h72M96 60h48" stroke="#4DE1C1" strokeWidth="1.3" strokeDasharray="4 3" />
          <circle cx="120" cy="34" r="4" fill="#D7FF3F" />
          <circle cx="48" cy="96" r="3" fill="#E95D8F" />
          <circle cx="192" cy="96" r="3" fill="#E95D8F" />
          <path d="M120 34v74M48 96h144" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="2 4" />
          <text x="14" y="125" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">ASSEMBLY DECONSTRUCTION</text>
        </g>
      )}

      {variant === 'styling' && (
        <g>
          <path d="M24 104C64 104 72 38 120 38s56 66 96 66" stroke="#D7FF3F" strokeWidth="2" />
          <path d="M24 114C64 114 76 50 120 50s56 64 96 64" stroke="#8B5CF6" strokeWidth="1.2" strokeOpacity="0.85" />
          <path d="M24 94C64 94 68 26 120 26s52 68 96 68" stroke="#4DE1C1" strokeWidth="1.1" strokeOpacity="0.7" strokeDasharray="4 3" />
          <path d="M120 38V16M120 38l46-22" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="2 3" />
          <circle cx="120" cy="38" r="3.5" fill="#E95D8F" />
          <circle cx="166" cy="16" r="2.5" fill="currentColor" fillOpacity="0.6" />
          <circle cx="74" cy="38" r="2.5" fill="currentColor" fillOpacity="0.6" />
          <path d="M24 120h192" stroke="currentColor" strokeOpacity="0.2" />
          <text x="24" y="18" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">CURVATURE / G2</text>
        </g>
      )}

      {variant === 'design' && (
        <g>
          <path d="M120 24 190 50l-70 26-70-26z" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M50 50v22l70 26 70-26V50" stroke="currentColor" strokeOpacity="0.4" />
          <path d="M120 76v30" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
          <path d="M72 94 120 112l48-18" stroke="#4DE1C1" strokeWidth="1.3" />
          <path d="M72 94v10l48 18 48-18V94" stroke="currentColor" strokeOpacity="0.3" />
          <path d="M120 24v88" stroke="#D7FF3F" strokeOpacity="0.6" strokeDasharray="2 4" />
          <circle cx="120" cy="76" r="3" fill="#D7FF3F" />
          <text x="14" y="128" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">PARAMETRIC ASSEMBLY</text>
        </g>
      )}

      {variant === 'cae' && (
        <g>
          <path d="M44 108 120 30l76 78z" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M68 108 120 54l52 54M92 108l28-28 28 28" stroke="#E95D8F" strokeOpacity="0.7" strokeWidth="1" />
          <path d="M44 108h152M120 30v78" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 4" />
          <circle cx="120" cy="54" r="4" fill="#D7FF3F" />
          <path d="M158 34h44M158 42h30M158 50h20" stroke="#4DE1C1" strokeWidth="1.2" />
          <text x="158" y="26" fill="currentColor" fillOpacity="0.5" fontSize="7" fontFamily="Inter, sans-serif" letterSpacing="1.2">LOAD CASE</text>
        </g>
      )}

      {variant === 'poc' && (
        <g>
          <path d="M42 104h156v12H42z" stroke="#8B5CF6" strokeWidth="1.4" />
          <rect x="76" y="80" width="88" height="24" stroke="#4DE1C1" strokeWidth="1.2" />
          <path d="M88 80V62l32-16 32 16v18" stroke="#D7FF3F" strokeWidth="1.4" />
          <path d="M88 62 120 78l32-16M120 46v32" stroke="currentColor" strokeOpacity="0.45" />
          <path d="M120 24v-8M116 20l4-4 4 4" stroke="#E95D8F" strokeWidth="1.2" />
          <path d="M52 104V88M188 104V88" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="2 3" />
          <text x="14" y="130" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">FIT · FORM · FUNCTION</text>
        </g>
      )}

      {variant === 'tooling' && (
        <g>
          <rect x="42" y="40" width="156" height="64" rx="3" stroke="#8B5CF6" strokeWidth="1.4" />
          <path d="M42 64h156M42 88h156" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
          <path d="M84 40v22l24 12 24-12V40" stroke="#D7FF3F" strokeWidth="1.5" />
          <path d="M84 104v-30M156 104v-30" stroke="#4DE1C1" strokeWidth="1.3" />
          <circle cx="84" cy="104" r="3" fill="#4DE1C1" />
          <circle cx="156" cy="104" r="3" fill="#4DE1C1" />
          <path d="M60 52h8M172 52h8M60 96h8M172 96h8" stroke="#E95D8F" strokeWidth="1.2" />
          <text x="14" y="126" fill="currentColor" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.5">TOOLING / PPAP</text>
        </g>
      )}
    </svg>
  )
}
