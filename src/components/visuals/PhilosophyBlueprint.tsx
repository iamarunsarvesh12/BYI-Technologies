import { useId } from 'react'

export default function PhilosophyBlueprint() {
  const suffix = useId().replace(/:/g, '')
  const gridId = `philosophy-grid-${suffix}`

  return (
    <svg
      viewBox="0 0 460 240"
      fill="none"
      role="img"
      aria-label="CAD tolerance and surface continuity diagram showing a controlled section, dimension callouts and curvature combs"
      className="h-full w-full"
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="#F7F4EE" strokeOpacity="0.06" strokeWidth="0.8" />
        </pattern>
      </defs>

      <rect width="460" height="240" fill={`url(#${gridId})`} />

      {/* Section profile */}
      <path
        d="M36 172C96 172 112 76 188 76s96 84 164 84 74-52 74-52"
        stroke="#D7FF3F"
        strokeWidth="2"
      />
      <path
        d="M36 182C100 182 118 88 190 88s94 82 162 82 72-46 72-46"
        stroke="#8B5CF6"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      <path
        d="M36 162C92 162 106 64 186 64s98 86 166 86 72-58 72-58"
        stroke="#4DE1C1"
        strokeWidth="1.1"
        strokeDasharray="5 5"
        strokeOpacity="0.8"
      />

      {/* Curvature comb ticks */}
      <g stroke="#E95D8F" strokeWidth="1.1" strokeOpacity="0.8">
        <path d="M92 152v22M126 136v36M160 104v44M194 74v54M228 88v40M262 120v36M296 138v26M330 152v16" />
      </g>
      <path
        d="M92 152C110 126 138 102 160 104M194 74c14 8 26 22 34 42M262 120c12 8 22 16 34 26"
        stroke="#E95D8F"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Dimension callout */}
      <path d="M160 200h128M160 194v12M288 194v12" stroke="#4DE1C1" strokeOpacity="0.8" strokeWidth="1" />
      <path d="M160 200l9-4v8zM288 200l-9-4v8z" fill="#4DE1C1" />
      <rect x="190" y="190" width="68" height="20" fill="#21152B" />
      <text x="196" y="204" fill="#4DE1C1" fontSize="8.5" fontFamily="Inter, sans-serif" letterSpacing="1.4">
        ± 0.05 MM
      </text>

      {/* Datum marker */}
      <path d="M404 124v44M396 124h16" stroke="#F7F4EE" strokeOpacity="0.45" />
      <text x="392" y="186" fill="#F7F4EE" fillOpacity="0.5" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="1.6">
        DATUM B
      </text>

      <g fill="#F7F4EE" fillOpacity="0.45" fontSize="8.5" fontFamily="Inter, sans-serif" letterSpacing="1.8">
        <text x="20" y="28">SECTION // A-A</text>
        <text x="336" y="28">G2 CONTINUITY</text>
        <text x="20" y="226">MANUFACTURABILITY INPUT</text>
      </g>
    </svg>
  )
}
