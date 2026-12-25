export default function AboutBlueprint() {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      role="img"
      aria-label="Technical CAD blueprint of a vehicle side profile with surface control points and packaging envelope"
      className="h-full w-full"
    >
      <defs>
        <pattern id="about-cad-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" stroke="#F7F4EE" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
        <linearGradient id="about-surface" x1="60" y1="120" x2="500" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#4DE1C1" stopOpacity="0.22" />
          <stop offset="1" stopColor="#D7FF3F" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="560" height="400" fill="url(#about-cad-grid)" />

      {/* Axis and calibration marks */}
      <path d="M28 320h504M280 28v344" stroke="#F7F4EE" strokeOpacity="0.1" strokeDasharray="3 6" />
      <path d="M28 32h14M28 32v14M532 368h-14M532 368v-14" stroke="#4DE1C1" strokeOpacity="0.8" strokeWidth="1.5" />

      {/* Packaging envelope */}
      <rect x="74" y="128" width="412" height="158" rx="18" stroke="#F7F4EE" strokeOpacity="0.2" strokeDasharray="5 6" />
      <text x="82" y="118" fill="#F7F4EE" fillOpacity="0.45" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="2">
        PACKAGING ENVELOPE
      </text>

      {/* Concept surface silhouette */}
      <path
        d="M64 266c6-30 28-44 68-50l54-12 48-52c18-18 42-26 78-26h58c30 0 52 12 72 36l38 44 24 12c14 6 18 18 18 34v14H64z"
        fill="url(#about-surface)"
        stroke="#D7FF3F"
        strokeWidth="2"
      />
      <path
        d="M186 204l48-52c18-18 42-26 78-26h58c30 0 52 12 72 36l28 34-84 8H186z"
        stroke="#4DE1C1"
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />
      <path d="M260 152l84-8M234 204h232" stroke="#8B5CF6" strokeOpacity="0.8" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Wheels and arch geometry */}
      <circle cx="152" cy="276" r="42" fill="#21152B" stroke="#F7F4EE" strokeOpacity="0.75" strokeWidth="1.6" />
      <circle cx="152" cy="276" r="24" stroke="#8B5CF6" strokeWidth="1.2" />
      <circle cx="152" cy="276" r="4" fill="#D7FF3F" />
      <circle cx="424" cy="276" r="42" fill="#21152B" stroke="#F7F4EE" strokeOpacity="0.75" strokeWidth="1.6" />
      <circle cx="424" cy="276" r="24" stroke="#8B5CF6" strokeWidth="1.2" />
      <circle cx="424" cy="276" r="4" fill="#D7FF3F" />

      {/* Surface control points & Bezier handles */}
      <path d="M186 204l-30-18M186 204l32 16M302 126l-24-24M302 126l30-14" stroke="#E95D8F" strokeOpacity="0.75" strokeWidth="1" />
      <circle cx="186" cy="204" r="4" fill="#E95D8F" />
      <circle cx="302" cy="126" r="4" fill="#E95D8F" />
      <circle cx="156" cy="186" r="2.5" fill="#E95D8F" />
      <circle cx="218" cy="220" r="2.5" fill="#E95D8F" />
      <circle cx="278" cy="102" r="2.5" fill="#E95D8F" />
      <circle cx="332" cy="112" r="2.5" fill="#E95D8F" />

      {/* Dimension lines */}
      <path d="M64 344h432M64 336v16M496 336v16" stroke="#4DE1C1" strokeOpacity="0.7" strokeWidth="1" />
      <path d="M64 344l10-4v8zM496 344l-10-4v8z" fill="#4DE1C1" />
      <rect x="238" y="334" width="84" height="20" fill="#21152B" />
      <text x="248" y="348" fill="#4DE1C1" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.8">
        CONCEPT → BUILD
      </text>

      {/* Corner readouts */}
      <g fill="#F7F4EE" fillOpacity="0.45" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="2">
        <text x="28" y="48">SURFACE // A-01</text>
        <text x="438" y="48">REV 04</text>
        <text x="28" y="380">X 000.00 · Y 000.00</text>
        <text x="428" y="380">SCALE 1:1</text>
      </g>
    </svg>
  )
}
