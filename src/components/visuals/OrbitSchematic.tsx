import { motion, useReducedMotion } from 'framer-motion'

const CENTER = 240

export default function OrbitSchematic() {
  const prefersReducedMotion = useReducedMotion()
  const spin = (duration: number, reverse = false) =>
    prefersReducedMotion
      ? undefined
      : {
          rotate: reverse ? -360 : 360,
          transition: { duration, repeat: Infinity, ease: 'linear' as const },
        }

  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-5 text-porcelain shadow-[0_32px_80px_-28px_rgba(33,21,43,0.55)] sm:p-7">
      {/* Ambient engineering glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ultraviolet/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-luminous-mint/20 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
        <span className="text-porcelain/70">System // Orbit-01</span>
        <span className="inline-flex items-center gap-2 text-luminous-mint">
          <span className="h-2 w-2 rounded-full bg-luminous-mint shadow-[0_0_10px_#4DE1C1]" />
          Active
        </span>
      </div>

      <div className="relative mt-4 aspect-square w-full">
        <svg
          viewBox="0 0 480 480"
          role="img"
          aria-label="Animated orbital engineering schematic representing integrated concept-to-production workflows"
          className="h-full w-full"
        >
          <defs>
            <pattern id="orbit-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F7F4EE" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
            <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D7FF3F" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#D7FF3F" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="480" height="480" fill="url(#orbit-grid)" />
          <circle cx={CENTER} cy={CENTER} r="170" fill="url(#core-glow)" />

          {/* Fixed calibration rings */}
          <circle cx={CENTER} cy={CENTER} r="196" fill="none" stroke="#F7F4EE" strokeOpacity="0.12" strokeDasharray="2 8" />
          <circle cx={CENTER} cy={CENTER} r="150" fill="none" stroke="#F7F4EE" strokeOpacity="0.12" />
          <circle cx={CENTER} cy={CENTER} r="96" fill="none" stroke="#F7F4EE" strokeOpacity="0.09" strokeDasharray="4 6" />

          {/* Crosshair axes */}
          <line x1="24" y1={CENTER} x2="456" y2={CENTER} stroke="#F7F4EE" strokeOpacity="0.1" />
          <line x1={CENTER} y1="24" x2={CENTER} y2="456" stroke="#F7F4EE" strokeOpacity="0.1" />

          {/* Rotating orbital paths */}
          <motion.g style={{ transformOrigin: `${CENTER}px ${CENTER}px` }} animate={spin(28)}>
            <ellipse
              cx={CENTER}
              cy={CENTER}
              rx="188"
              ry="72"
              fill="none"
              stroke="#8B5CF6"
              strokeOpacity="0.8"
              strokeWidth="1.5"
            />
            <circle cx="428" cy={CENTER} r="7" fill="#8B5CF6" />
            <circle cx="52" cy={CENTER} r="3.5" fill="#F7F4EE" fillOpacity="0.7" />
          </motion.g>

          <motion.g style={{ transformOrigin: `${CENTER}px ${CENTER}px` }} animate={spin(36, true)}>
            <ellipse
              cx={CENTER}
              cy={CENTER}
              rx="164"
              ry="64"
              transform={`rotate(60 ${CENTER} ${CENTER})`}
              fill="none"
              stroke="#4DE1C1"
              strokeOpacity="0.75"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />
            <circle cx="404" cy={CENTER} r="6" fill="#4DE1C1" />
          </motion.g>

          <motion.g style={{ transformOrigin: `${CENTER}px ${CENTER}px` }} animate={spin(44)}>
            <ellipse
              cx={CENTER}
              cy={CENTER}
              rx="132"
              ry="48"
              transform={`rotate(-60 ${CENTER} ${CENTER})`}
              fill="none"
              stroke="#E95D8F"
              strokeOpacity="0.7"
              strokeWidth="1.25"
            />
            <circle cx="372" cy={CENTER} r="5" fill="#E95D8F" />
          </motion.g>

          {/* Core geometry */}
          <motion.g style={{ transformOrigin: `${CENTER}px ${CENTER}px` }} animate={spin(60, true)}>
            <polygon
              points="240,180 292,210 292,270 240,300 188,270 188,210"
              fill="#21152B"
              stroke="#D7FF3F"
              strokeWidth="1.5"
              strokeOpacity="0.9"
            />
            <polygon
              points="240,198 276,219 276,261 240,282 204,261 204,219"
              fill="none"
              stroke="#F7F4EE"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          </motion.g>

          <circle cx={CENTER} cy={CENTER} r="20" fill="#D7FF3F" fillOpacity="0.12" />
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r="8"
            fill="#D7FF3F"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.25, 1], opacity: [1, 0.7, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />

          {/* Technical annotations */}
          <g fill="#F7F4EE" fillOpacity="0.45" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="2">
            <text x="24" y="32">X 00.00</text>
            <text x="392" y="456">Y 12.84</text>
            <text x="24" y="456">REV 04</text>
          </g>
          <path d="M 24 44 h 18 M 438 444 h 18" stroke="#4DE1C1" strokeOpacity="0.7" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
        <span className="text-acid-lime">Concept → Production</span>
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-6 rounded-full bg-acid-lime" />
          <span className="h-1.5 w-6 rounded-full bg-ultraviolet" />
          <span className="h-1.5 w-6 rounded-full bg-luminous-mint" />
          <span className="h-1.5 w-6 rounded-full bg-hyper-coral" />
        </div>
      </div>
    </div>
  )
}
