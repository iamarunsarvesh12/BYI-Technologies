import { useId } from 'react'

export default function VisionBlueprint() {
  const suffix = useId().replace(/:/g, '')
  const gridId = `vision-grid-${suffix}`
  const beamId = `vision-beam-${suffix}`

  return (
    <svg
      viewBox="0 0 420 300"
      fill="none"
      role="img"
      aria-label="Technical CAD sightline diagram converging on a target datum with projected trajectory arcs"
      className="h-full w-full"
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="#F7F4EE" strokeOpacity="0.07" strokeWidth="0.8" />
        </pattern>
        <linearGradient id={beamId} x1="20" y1="250" x2="330" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.05" />
          <stop offset="1" stopColor="#D7FF3F" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="420" height="300" fill={`url(#${gridId})`} />

      {/* Calibration ticks */}
      <path d="M20 20h12M20 20v12M400 280h-12M400 280v-12" stroke="#4DE1C1" strokeOpacity="0.75" strokeWidth="1.2" />

      {/* Sightline cone */}
      <path d="M36 258 318 76l26 10L60 286z" fill={`url(#${beamId})`} />
      <path d="M36 258 318 76M52 280l292-182" stroke="#D7FF3F" strokeOpacity="0.65" strokeWidth="1.1" strokeDasharray="5 5" />

      {/* Datum axes */}
      <path d="M322 44v206M180 150h210" stroke="#F7F4EE" strokeOpacity="0.14" strokeDasharray="3 5" />

      {/* Concentric target rings */}
      <circle cx="322" cy="150" r="76" stroke="#F7F4EE" strokeOpacity="0.18" />
      <circle cx="322" cy="150" r="48" stroke="#8B5CF6" strokeOpacity="0.85" strokeWidth="1.3" />
      <circle cx="322" cy="150" r="22" stroke="#4DE1C1" strokeWidth="1.4" />
      <circle cx="322" cy="150" r="6" fill="#D7FF3F" />

      {/* Trajectory arcs */}
      <path d="M64 210C138 154 214 96 310 116" stroke="#4DE1C1" strokeWidth="1.5" />
      <path d="M78 240C150 196 236 152 316 142" stroke="#E95D8F" strokeWidth="1.3" strokeDasharray="6 4" />
      <path d="M96 268C170 236 244 206 322 172" stroke="#8B5CF6" strokeWidth="1.3" />

      {/* Control nodes */}
      <circle cx="64" cy="210" r="4" fill="#4DE1C1" />
      <circle cx="78" cy="240" r="3.5" fill="#E95D8F" />
      <circle cx="96" cy="268" r="3.5" fill="#8B5CF6" />
      <path d="M64 210l-14-10M78 240l-16 2" stroke="#F7F4EE" strokeOpacity="0.35" strokeWidth="1" />

      {/* Datum callout */}
      <path d="M322 150h64" stroke="#D7FF3F" strokeOpacity="0.6" strokeWidth="1" />
      <rect x="330" y="128" width="74" height="18" fill="#21152B" />
      <text x="334" y="141" fill="#D7FF3F" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.6" fontWeight="600">
        TRUE NORTH
      </text>

      <g fill="#F7F4EE" fillOpacity="0.45" fontSize="8.5" fontFamily="Inter, sans-serif" letterSpacing="1.8">
        <text x="20" y="40">VECTOR // TRAJECTORY</text>
        <text x="336" y="40">DATUM 00</text>
        <text x="20" y="286">RANGE 0.00 — 1.00</text>
        <text x="332" y="286">CONVERGENCE</text>
      </g>
    </svg>
  )
}
