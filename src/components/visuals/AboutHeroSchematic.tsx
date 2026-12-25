import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'

const CENTER = 240

interface IntegrationNode {
  x: number
  y: number
  label: string
  color: string
  anchor: 'start' | 'end'
  dx: number
  dy: number
}

const nodes: IntegrationNode[] = [
  { x: 112, y: 112, label: 'STYLING', color: '#D7FF3F', anchor: 'end', dx: -24, dy: -8 },
  { x: 368, y: 112, label: 'CAD / CAE', color: '#8B5CF6', anchor: 'start', dx: 24, dy: -8 },
  { x: 112, y: 368, label: 'POC BUILD', color: '#4DE1C1', anchor: 'end', dx: -24, dy: 18 },
  { x: 368, y: 368, label: 'TOOLING', color: '#E95D8F', anchor: 'start', dx: 24, dy: 18 },
]

export default function AboutHeroSchematic() {
  const prefersReducedMotion = useReducedMotion()
  const gridId = `about-hero-grid-${useId().replace(/:/g, '')}`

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
        <span className="text-porcelain/70">BYI // Integration Model</span>
        <span className="inline-flex items-center gap-2 text-luminous-mint">
          <span className="h-2 w-2 rounded-full bg-luminous-mint shadow-[0_0_10px_#4DE1C1]" />
          Active
        </span>
      </div>

      <div className="relative mt-4 aspect-square w-full">
        <svg
          viewBox="0 0 480 480"
          fill="none"
          role="img"
          aria-label="CAD integration model connecting styling, CAD and CAE, proof-of-concept builds and tooling around one engineering core"
          className="h-full w-full"
        >
          <defs>
            <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" stroke="#F7F4EE" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="480" fill={`url(#${gridId})`} />

          <circle cx={CENTER} cy={CENTER} r="196" fill="none" stroke="#F7F4EE" strokeOpacity="0.1" strokeDasharray="2 8" />
          <circle cx={CENTER} cy={CENTER} r="142" fill="none" stroke="#F7F4EE" strokeOpacity="0.12" />

          <motion.g
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse cx={CENTER} cy={CENTER} rx="196" ry="74" fill="none" stroke="#4DE1C1" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="7 6" />
            <circle cx="436" cy={CENTER} r="5" fill="#4DE1C1" />
          </motion.g>

          {/* Radial integration paths */}
          {nodes.map((node) => (
            <g key={node.label}>
              <line x1={CENTER} y1={CENTER} x2={node.x} y2={node.y} stroke="#F7F4EE" strokeOpacity="0.2" strokeDasharray="4 5" />
              <circle cx={node.x} cy={node.y} r="18" fill="#21152B" stroke={node.color} strokeWidth="1.5" />
              <circle cx={node.x} cy={node.y} r="5" fill={node.color} />
              <text
                x={node.x + node.dx}
                y={node.y + node.dy}
                textAnchor={node.anchor}
                fill="#F7F4EE"
                fillOpacity="0.72"
                fontSize="10"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
                letterSpacing="1.6"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Core */}
          <polygon
            points="240,186 287,213 287,267 240,294 193,267 193,213"
            fill="#21152B"
            stroke="#D7FF3F"
            strokeWidth="1.6"
          />
          <polygon
            points="240,202 273,221 273,259 240,278 207,259 207,221"
            fill="none"
            stroke="#F7F4EE"
            strokeOpacity="0.35"
          />
          <motion.circle
            cx={CENTER}
            cy={CENTER}
            r="10"
            fill="#D7FF3F"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.2, 1], opacity: [1, 0.75, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
          />
          <text
            x={CENTER}
            y={CENTER + 36}
            textAnchor="middle"
            fill="#D7FF3F"
            fontSize="9"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            letterSpacing="2"
          >
            BYI CORE
          </text>

          <g fill="#F7F4EE" fillOpacity="0.4" fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="2">
            <text x="20" y="30">MODEL // 01</text>
            <text x="380" y="30">REV 04</text>
            <text x="20" y="460">X 00.00 · Y 00.00</text>
          </g>
        </svg>
      </div>

      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
        <span className="text-acid-lime">One Connected Workflow</span>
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
