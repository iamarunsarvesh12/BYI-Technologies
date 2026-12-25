import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'

const CENTER = 240

interface ServiceNode {
  x: number
  y: number
  label: string
  color: string
  text: string
}

const nodes: ServiceNode[] = [
  { x: 240, y: 94, label: '01', color: '#D7FF3F', text: '#21152B' },
  { x: 379, y: 195, label: '02', color: '#8B5CF6', text: '#F7F4EE' },
  { x: 326, y: 358, label: '03', color: '#E95D8F', text: '#21152B' },
  { x: 154, y: 358, label: '04', color: '#4DE1C1', text: '#21152B' },
  { x: 101, y: 195, label: '05', color: '#F7F4EE', text: '#21152B' },
]

const legend = [
  { index: '01', label: 'Benchmarking', color: '#D7FF3F' },
  { index: '02', label: 'Class-A Styling', color: '#8B5CF6' },
  { index: '03', label: 'Detailed Design', color: '#E95D8F' },
  { index: '04', label: 'POC Builds', color: '#4DE1C1' },
  { index: '05', label: 'Tooling & PPAP', color: '#F7F4EE' },
]

export default function ServicesHeroSchematic() {
  const prefersReducedMotion = useReducedMotion()
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gridId = `services-hero-grid-${uid}`
  const glowId = `services-hero-glow-${uid}`

  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] border border-orbit-aubergine/10 bg-orbit-aubergine p-5 text-porcelain shadow-[0_32px_80px_-28px_rgba(33,21,43,0.55)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ultraviolet/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-luminous-mint/15 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-xs">
        <span className="text-porcelain/70">BYI // Services Matrix</span>
        <span className="inline-flex items-center gap-2 text-luminous-mint">
          <span className="h-2 w-2 rounded-full bg-luminous-mint shadow-[0_0_10px_#4DE1C1]" />
          05 Connected Services
        </span>
      </div>

      <div className="relative mt-4 aspect-square w-full">
        <svg
          viewBox="0 0 480 480"
          fill="none"
          role="img"
          aria-label="CAD services matrix showing five connected engineering services orbiting one integrated BYI core"
          className="h-full w-full"
        >
          <defs>
            <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" stroke="#F7F4EE" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="480" height="480" fill={`url(#${gridId})`} />
          <circle cx={CENTER} cy={CENTER} r="180" fill={`url(#${glowId})`} />

          {/* Calibration rings and axes */}
          <circle cx={CENTER} cy={CENTER} r="192" stroke="#F7F4EE" strokeOpacity="0.12" strokeDasharray="2 8" />
          <circle cx={CENTER} cy={CENTER} r="168" stroke="#F7F4EE" strokeOpacity="0.08" />
          <circle cx={CENTER} cy={CENTER} r="146" stroke="#4DE1C1" strokeOpacity="0.22" strokeDasharray="2 7" />
          <circle cx={CENTER} cy={CENTER} r="110" stroke="#F7F4EE" strokeOpacity="0.08" strokeDasharray="4 6" />
          <path d="M240 34v24M240 422v24M34 240h24M422 240h24" stroke="#F7F4EE" strokeOpacity="0.25" />

          {/* Rotating service orbits */}
          <motion.g
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse cx={CENTER} cy={CENTER} rx="192" ry="72" stroke="#4DE1C1" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="7 6" />
            <circle cx="432" cy={CENTER} r="5" fill="#4DE1C1" />
          </motion.g>
          <motion.g
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse
              cx={CENTER}
              cy={CENTER}
              rx="178"
              ry="62"
              transform={`rotate(58 ${CENTER} ${CENTER})`}
              stroke="#8B5CF6"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <ellipse
              cx={CENTER}
              cy={CENTER}
              rx="178"
              ry="62"
              transform={`rotate(-22 ${CENTER} ${CENTER})`}
              stroke="#D7FF3F"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx="418" cy={CENTER} r="4" fill="#8B5CF6" />
          </motion.g>

          {/* Radial links to each service node */}
          {nodes.map((node) => (
            <line
              key={node.label}
              x1={CENTER}
              y1={CENTER}
              x2={node.x}
              y2={node.y}
              stroke="#F7F4EE"
              strokeOpacity="0.2"
              strokeDasharray="4 5"
            />
          ))}

          {/* Five service nodes */}
          {nodes.map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="25" fill="#21152B" stroke={node.color} strokeOpacity="0.35" />
              <circle cx={node.x} cy={node.y} r="19" fill={node.color} />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill={node.text}
                fontSize="11"
                fontFamily="Inter, sans-serif"
                fontWeight="700"
                letterSpacing="0.6"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Integrated engineering core */}
          <polygon
            points="240,188 285,214 285,266 240,292 195,266 195,214"
            fill="#21152B"
            stroke="#D7FF3F"
            strokeWidth="1.6"
          />
          <polygon
            points="240,200 276,221 276,259 240,280 204,259 204,221"
            stroke="#F7F4EE"
            strokeOpacity="0.28"
          />
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r="66"
            stroke="#D7FF3F"
            strokeOpacity="0.35"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.35, 0.08, 0.35] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />
          <text
            x={CENTER}
            y="233"
            textAnchor="middle"
            fill="#F7F4EE"
            fontSize="19"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight="700"
            letterSpacing="1"
          >
            BYI
          </text>
          <text
            x={CENTER}
            y="250"
            textAnchor="middle"
            fill="#D7FF3F"
            fontSize="8"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            letterSpacing="2.2"
          >
            SERVICES
          </text>
          <motion.circle
            cx={CENTER}
            cy="264"
            r="3"
            fill="#D7FF3F"
            animate={prefersReducedMotion ? undefined : { opacity: [1, 0.35, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <g fill="#F7F4EE" fillOpacity="0.42" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.8">
            <text x="22" y="30">SERVICES // MATRIX 05</text>
            <text x="458" y="30" textAnchor="end">REV 05</text>
            <text x="22" y="462">X 000.00 · Y 000.00</text>
            <text x="458" y="462" textAnchor="end">CONCEPT → PRODUCTION</text>
          </g>
        </svg>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4">
        {legend.map((item) => (
          <span
            key={item.index}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-porcelain/70"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span style={{ color: item.color }}>{item.index}</span>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}
