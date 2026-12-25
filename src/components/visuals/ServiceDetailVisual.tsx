import { useId } from 'react'
import type { BlueprintVariant } from '../../config/site'

type Tone = 'dark' | 'light'

interface ServiceDetailVisualProps {
  variant: BlueprintVariant
  tone?: Tone
  className?: string
}

const visualLabels: Record<BlueprintVariant, string> = {
  benchmarking:
    'Exploded reference vehicle layers with a 3D scanning grid, measurement datums and dimensional analysis annotations',
  styling:
    'Digital Class-A surface with zebra highlight stripes, control hull points and a curvature comb analysis',
  design:
    'Parametric CAD frame and enclosure with package dimensions, structural mesh and CAE load paths',
  poc: 'Physical test rig holding a prototype assembly with actuator loads, a fitment gauge and sensor markers',
  tooling:
    'Die block cavity geometry with parting line, CMM inspection probe and a PPAP documentation checklist',
}

const topLeft: Record<BlueprintVariant, string> = {
  benchmarking: 'EXPLODED // SCAN + MEASURE',
  styling: 'DIGITAL CLAY // ZEBRA ANALYSIS',
  design: 'CAD // STRUCTURE + CAE',
  poc: 'POC RIG // PHYSICAL VALIDATION',
  tooling: 'TOOLING // CAVITY + INSPECTION',
}

const figLabel: Record<BlueprintVariant, string> = {
  benchmarking: 'FIG. 01',
  styling: 'FIG. 02',
  design: 'FIG. 03',
  poc: 'FIG. 04',
  tooling: 'FIG. 05',
}

const surfacePath =
  'M62 258 C132 194 200 138 302 116 C384 98 452 124 498 190 L470 284 C392 250 326 246 254 260 C182 274 118 284 62 258 Z'

const combPath = Array.from({ length: 31 }, (_, index) => {
  const x = 96 + index * 12
  const height = 6 + 32 * Math.sin((index / 30) * Math.PI) ** 2
  return `M${x - 6} 348 L${x} ${Math.round(348 - height)} L${x + 6} 348`
}).join(' ')

const zebraStripes = Array.from({ length: 13 }, (_, index) => {
  const dy = -44 + index * 13
  return {
    d: `M30 ${270 + dy} C120 ${208 + dy} 198 ${154 + dy} 304 ${132 + dy} C388 ${116 + dy} 454 ${142 + dy} 530 ${220 + dy}`,
    stroke: index % 3 === 0 ? '#D7FF3F' : '#F7F4EE',
    opacity: index % 3 === 0 ? 0.34 : 0.2,
  }
})

export default function ServiceDetailVisual({
  variant,
  tone = 'dark',
  className = '',
}: ServiceDetailVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gridId = `service-detail-grid-${uid}`
  const surfaceGradientId = `service-detail-surface-${uid}`
  const clipId = `service-detail-clip-${uid}`

  const dark = tone === 'dark'
  const ink = dark ? '#F7F4EE' : '#21152B'
  const backdrop = dark ? '#21152B' : '#F7F4EE'
  const gridOpacity = dark ? 0.075 : 0.06
  const softText = dark ? 0.6 : 0.68

  const hi = dark ? '#D7FF3F' : '#8B5CF6'
  const secondary = dark ? '#4DE1C1' : '#8B5CF6'
  const violet = '#8B5CF6'
  const mint = '#4DE1C1'
  const lime = '#D7FF3F'
  const coral = '#E95D8F'

  const labelProps = {
    fill: ink,
    fillOpacity: softText,
    fontSize: 9.5,
    fontFamily: 'Inter, sans-serif',
    letterSpacing: 1.6,
  }

  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      role="img"
      aria-label={visualLabels[variant]}
      className={className}
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke={ink} strokeOpacity={gridOpacity} strokeWidth="0.8" />
        </pattern>
        <linearGradient id={surfaceGradientId} x1="70" y1="250" x2="480" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#21152B" />
          <stop offset="1" stopColor="#4DE1C1" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d={surfacePath} />
        </clipPath>
      </defs>

      <rect width="560" height="400" fill={`url(#${gridId})`} />

      {/* Drawing sheet registration marks */}
      <path
        d="M8 20V8h12M552 8h-12M552 380v12h-12M8 392v-12h12"
        stroke={hi}
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />

      <text x="28" y="30" {...labelProps}>
        {topLeft[variant]}
      </text>
      <text x="532" y="30" textAnchor="end" {...labelProps}>
        {figLabel[variant]}
      </text>

      {variant === 'benchmarking' && (
        <g>
          {/* Exploded alignment guides */}
          <path d="M160 108V332M400 108V332" stroke={ink} strokeOpacity="0.16" strokeDasharray="3 6" />

          {/* Layer tags */}
          <g fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1.2">
            <rect x="26" y="78" width="24" height="18" rx="4" stroke={hi} strokeOpacity="0.8" />
            <text x="38" y="91" textAnchor="middle" fill={hi}>
              A
            </text>
            <path d="M50 87H168" stroke={ink} strokeOpacity="0.2" strokeDasharray="2 4" />
            <rect x="26" y="162" width="24" height="18" rx="4" stroke={hi} strokeOpacity="0.8" />
            <text x="38" y="175" textAnchor="middle" fill={hi}>
              B
            </text>
            <path d="M50 171H128" stroke={ink} strokeOpacity="0.2" strokeDasharray="2 4" />
            <rect x="26" y="256" width="24" height="18" rx="4" stroke={hi} strokeOpacity="0.8" />
            <text x="38" y="269" textAnchor="middle" fill={hi}>
              C
            </text>
            <path d="M50 265H122" stroke={ink} strokeOpacity="0.2" strokeDasharray="2 4" />
          </g>

          {/* Roof / closure panel */}
          <text
            x="280"
            y="50"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.5"
          >
            ROOF / CLOSURE PANEL
          </text>
          <path
            d="M176 86 Q280 56 384 86 L366 102 Q280 82 194 102 Z"
            fill={violet}
            fillOpacity="0.28"
            stroke={violet}
            strokeWidth="1.5"
          />
          <path d="M210 84 Q280 66 350 84" stroke={ink} strokeOpacity="0.4" />

          {/* Body side structure */}
          <path
            d="M112 204 L134 158 C166 132 218 118 282 116 C346 114 408 132 444 158 L464 198 L452 226 L126 226 Z"
            fill={hi}
            fillOpacity="0.07"
            stroke={hi}
            strokeWidth="2"
          />
          <path
            d="M178 182 L196 154 C222 140 254 132 288 130 L306 178 L178 182 Z"
            stroke={ink}
            strokeOpacity="0.45"
            fill={ink}
            fillOpacity="0.04"
          />
          <path
            d="M318 128 L332 178 L332 226 M204 226 L198 182 M140 210 H448"
            stroke={ink}
            strokeOpacity="0.28"
            strokeDasharray="3 4"
          />

          {/* Scan grid sweep */}
          <g stroke={mint} strokeOpacity={dark ? 0.42 : 0.65} strokeWidth="0.8" strokeDasharray="2 5">
            <path d="M158 140V196M196 126V202M234 118V208M310 116V210M348 118V208M386 124V204M422 138V198" />
          </g>
          <rect x="306" y="76" width="3" height="256" rx="1.5" fill={hi} fillOpacity="0.55" />
          <path d="M196 190h8M200 186v8M354 166h8M358 162v8" stroke={coral} strokeWidth="1.2" />
          <circle cx="226" cy="166" r="2.6" fill={mint} />
          <circle cx="398" cy="186" r="2.6" fill={lime} />
          <circle cx="242" cy="212" r="2.6" fill={coral} />

          {/* Chassis / floor slab */}
          <path
            d="M126 252 H434 L452 268 L442 288 H118 L108 270 Z"
            fill={lime}
            fillOpacity={dark ? 0.14 : 0.34}
            stroke={hi}
            strokeWidth="1.6"
          />
          <g stroke={ink} strokeOpacity="0.5" strokeWidth="0.9">
            <rect x="154" y="262" width="38" height="16" rx="3" />
            <rect x="204" y="262" width="38" height="16" rx="3" />
            <rect x="254" y="262" width="38" height="16" rx="3" />
            <rect x="304" y="262" width="38" height="16" rx="3" />
            <rect x="354" y="262" width="38" height="16" rx="3" />
          </g>
          <path d="M132 270H424" stroke={ink} strokeOpacity="0.2" strokeDasharray="2 4" />

          {/* Wheels */}
          <g>
            <circle cx="168" cy="318" r="20" stroke={ink} strokeOpacity="0.72" strokeWidth="1.6" />
            <circle cx="168" cy="318" r="10" stroke={violet} strokeWidth="1.3" />
            <circle cx="168" cy="318" r="3" fill={hi} />
            <circle cx="392" cy="318" r="20" stroke={ink} strokeOpacity="0.72" strokeWidth="1.6" />
            <circle cx="392" cy="318" r="10" stroke={violet} strokeWidth="1.3" />
            <circle cx="392" cy="318" r="3" fill={hi} />
          </g>

          {/* Overall dimension */}
          <path d="M108 358v14M452 358v14M108 365H452" stroke={coral} strokeOpacity="0.85" />
          <path d="M108 365l10-4v8zM452 365l-10-4v8z" fill={coral} />
          <text
            x="280"
            y="389"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            DIMENSIONAL DATUM // REFERENCE
          </text>
        </g>
      )}

      {variant === 'styling' && (
        <g>
          {/* Control hull */}
          <path
            d="M62 258 L118 194 L202 134 L302 112 L408 108 L498 190"
            stroke={ink}
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          {[
            [62, 258],
            [118, 194],
            [202, 134],
            [302, 112],
            [408, 108],
            [498, 190],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="5" fill={coral} stroke={backdrop} strokeWidth="1.4" />
              <circle cx={cx} cy={cy} r="1.6" fill={backdrop} />
            </g>
          ))}

          {/* Digital clay surface with zebra highlight analysis */}
          <path d={surfacePath} fill={`url(#${surfaceGradientId})`} stroke={hi} strokeWidth="2.2" />
          <g clipPath={`url(#${clipId})`}>
            {zebraStripes.map((stripe, index) => (
              <path
                key={index}
                d={stripe.d}
                stroke={stripe.stroke}
                strokeOpacity={stripe.opacity}
                strokeWidth="9"
                fill="none"
              />
            ))}
          </g>
          <path
            d="M74 248 C140 190 206 142 302 122 C380 106 444 128 486 186"
            stroke={lime}
            strokeWidth="1.6"
            strokeOpacity="0.9"
          />
          <path
            d="M86 264 C148 214 214 168 300 148 C376 130 438 150 474 206"
            stroke={mint}
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="5 5"
          />

          {/* Curvature comb */}
          <path d="M70 348H490" stroke={ink} strokeOpacity="0.3" />
          <path d={combPath} stroke={secondary} strokeWidth="1.1" />
          <path d="M96 348H456" stroke={secondary} strokeOpacity="0.5" strokeWidth="0.8" />

          {/* Annotations */}
          <path d="M394 186 L432 146 H462" stroke={ink} strokeOpacity="0.35" strokeDasharray="2 3" />
          <text
            x="466"
            y="150"
            fill={ink}
            fillOpacity={softText}
            fontSize="9"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.3"
          >
            G2
          </text>
          <text
            x="280"
            y="374"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            CURVATURE COMB // SURFACE QUALITY
          </text>
          <text x="28" y="388" fill={ink} fillOpacity={softText} fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.4">
            HULL → SURFACE → HIGHLIGHT
          </text>
        </g>
      )}

      {variant === 'design' && (
        <g>
          {/* Package dimension */}
          <path d="M118 58v14M442 58v14M118 65H442" stroke={coral} strokeOpacity="0.85" />
          <path d="M118 65l10-4v8zM442 65l-10-4v8z" fill={coral} />
          <text
            x="280"
            y="48"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            PACKAGE DATUM // STRUCTURE
          </text>

          {/* Outer frame */}
          <path
            d="M158 86 H402 L442 124 V292 L406 326 H154 L118 292 V124 Z"
            fill={violet}
            fillOpacity="0.1"
            stroke={violet}
            strokeWidth="1.5"
          />
          <path
            d="M170 100 H390 L426 132 V284 L396 312 H164 L134 284 V132 Z"
            stroke={ink}
            strokeOpacity="0.28"
            strokeDasharray="4 5"
          />

          {/* Longitudinal rails and cross members */}
          <path d="M150 100V312M410 100V312" stroke={ink} strokeOpacity="0.6" strokeWidth="2.4" />
          <path
            d="M150 148H410M150 196H410M150 244H410M150 292H410"
            stroke={ink}
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          <path d="M280 100V168M280 264V312" stroke={ink} strokeOpacity="0.32" strokeDasharray="4 4" />

          {/* CAE load paths */}
          <path d="M150 148 L280 196 L410 148" stroke={coral} strokeOpacity="0.8" strokeWidth="1.3" strokeDasharray="5 4" />
          <path d="M150 244 L280 196 L410 244" stroke={coral} strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="5 4" />

          {/* Enclosed structural mesh */}
          <rect x="212" y="168" width="136" height="96" rx="10" fill={hi} fillOpacity={dark ? 0.1 : 0.14} stroke={hi} strokeWidth="1.6" />
          <rect x="226" y="182" width="108" height="68" rx="6" stroke={ink} strokeOpacity="0.35" strokeDasharray="3 4" />
          <g stroke={secondary} strokeOpacity="0.65" strokeWidth="0.9">
            <path d="M226 216H334M254 182V250M280 182V250M306 182V250" />
            <path d="M254 182L280 216L306 182M254 250L280 216L306 250M226 216L254 250M334 216L306 250" />
          </g>
          <circle cx="280" cy="216" r="4" fill={coral} />
          <text
            x="280"
            y="282"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="8.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.5"
          >
            CAE MESH / LOAD PATH
          </text>

          {/* Mount points */}
          {[
            [150, 112],
            [410, 112],
            [150, 300],
            [410, 300],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="8" fill={backdrop} stroke={coral} strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="2.8" fill={coral} />
            </g>
          ))}

          {/* Vertical dimension */}
          <path d="M482 86v240M476 86h12M476 326h12" stroke={ink} strokeOpacity="0.35" />
          <text x="494" y="210" fill={ink} fillOpacity={softText} fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">
            L
          </text>

          {/* Axis triad */}
          <g stroke={ink} strokeOpacity="0.5" strokeWidth="1.1">
            <path d="M44 356V330M44 356H72M44 356L62 338" />
          </g>
          <g fill={ink} fillOpacity={softText} fontSize="8" fontFamily="Inter, sans-serif">
            <text x="76" y="360">X</text>
            <text x="38" y="326">Y</text>
            <text x="66" y="334">Z</text>
          </g>

          <text
            x="280"
            y="382"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            BiW · CHASSIS · INTERIOR TRIM
          </text>
          <text x="532" y="382" textAnchor="end" fill={ink} fillOpacity={softText} fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.4">
            DFM / DFA
          </text>
        </g>
      )}

      {variant === 'poc' && (
        <g>
          {/* Test rig base and feet */}
          <rect x="84" y="314" width="392" height="18" rx="4" fill={violet} fillOpacity="0.2" stroke={ink} strokeOpacity="0.55" strokeWidth="1.4" />
          <rect x="100" y="332" width="34" height="10" rx="2" fill={ink} fillOpacity="0.3" />
          <rect x="426" y="332" width="34" height="10" rx="2" fill={ink} fillOpacity="0.3" />

          {/* Rig columns and top beam */}
          <rect x="120" y="104" width="16" height="210" rx="3" fill={violet} fillOpacity="0.2" stroke={ink} strokeOpacity="0.5" strokeWidth="1.3" />
          <rect x="424" y="104" width="16" height="210" rx="3" fill={violet} fillOpacity="0.2" stroke={ink} strokeOpacity="0.5" strokeWidth="1.3" />
          <rect x="112" y="88" width="336" height="18" rx="4" fill={violet} fillOpacity="0.2" stroke={ink} strokeOpacity="0.5" strokeWidth="1.3" />
          <path d="M128 104L100 124M432 104L460 124" stroke={ink} strokeOpacity="0.3" strokeWidth="1.1" />

          {/* Prototype supports */}
          <rect x="230" y="268" width="14" height="46" rx="2" fill={violet} fillOpacity="0.18" stroke={ink} strokeOpacity="0.45" />
          <rect x="316" y="268" width="14" height="46" rx="2" fill={violet} fillOpacity="0.18" stroke={ink} strokeOpacity="0.45" />

          {/* Prototype assembly */}
          <rect x="206" y="186" width="148" height="82" rx="18" fill={hi} fillOpacity={dark ? 0.1 : 0.16} stroke={hi} strokeWidth="2" />
          <path d="M236 186 C236 166 324 166 324 186" stroke={hi} strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx="280" cy="227" r="24" fill={backdrop} fillOpacity="0.6" stroke={mint} strokeWidth="1.5" />
          <circle cx="280" cy="227" r="10" fill={lime} fillOpacity="0.9" stroke={backdrop} strokeWidth="1.2" />
          {[
            [222, 202],
            [338, 202],
            [222, 252],
            [338, 252],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill={coral} stroke={backdrop} strokeWidth="1.2" />
          ))}

          {/* Vertical actuator */}
          <rect x="268" y="116" width="24" height="44" rx="4" fill={coral} fillOpacity="0.22" stroke={coral} strokeWidth="1.5" />
          <path d="M280 160V178" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M272 176L280 188L288 176" stroke={coral} strokeWidth="1.8" />
          <path d="M280 106V116" stroke={coral} strokeWidth="1.5" />
          <text x="302" y="140" fill={ink} fillOpacity={softText} fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.4">
            LOAD CASE
          </text>

          {/* Horizontal actuator */}
          <rect x="388" y="214" width="36" height="24" rx="4" fill={coral} fillOpacity="0.22" stroke={coral} strokeWidth="1.5" />
          <path d="M388 226H360" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <path d="M364 218L352 226L364 234" stroke={coral} strokeWidth="1.8" />

          {/* Fitment gauge */}
          <circle cx="172" cy="250" r="27" fill={backdrop} stroke={ink} strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="172" cy="250" r="20" stroke={ink} strokeOpacity="0.25" strokeDasharray="2 4" />
          <path d="M155 250a17 17 0 0 1 34 0" stroke={mint} strokeWidth="1.4" />
          <path d="M172 250L185 236" stroke={coral} strokeWidth="1.8" />
          <circle cx="172" cy="250" r="3" fill={hi} />
          <text
            x="172"
            y="298"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="8.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.4"
          >
            FITMENT
          </text>

          {/* Sensor markers */}
          <g stroke={coral} strokeWidth="1.1">
            <path d="M353 198v10M348 203h10" />
            <path d="M275 267v10M270 272h10" />
          </g>

          {/* Base datum dimension */}
          <path d="M84 358v14M476 358v14M84 365H476" stroke={ink} strokeOpacity="0.35" />
          <text
            x="280"
            y="388"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            RIG DATUM // FIT · FORM · FUNCTION
          </text>
        </g>
      )}

      {variant === 'tooling' && (
        <g>
          {/* Die block */}
          <path d="M58 78v14M322 78v14M58 85H322" stroke={coral} strokeOpacity="0.85" />
          <path d="M58 85l10-4v8zM322 85l-10-4v8z" fill={coral} />
          <text
            x="190"
            y="68"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.6"
          >
            DIE BLOCK // CAVITY DATUM
          </text>

          <rect x="58" y="130" width="264" height="184" rx="16" fill={violet} fillOpacity="0.14" stroke={violet} strokeWidth="1.6" />
          <rect x="74" y="146" width="232" height="152" rx="10" stroke={ink} strokeOpacity="0.25" strokeDasharray="4 5" />

          {/* Cavity geometry */}
          <rect x="102" y="168" width="176" height="108" rx="26" fill={lime} fillOpacity={dark ? 0.16 : 0.36} stroke={hi} strokeWidth="2" />
          <rect x="116" y="182" width="148" height="80" rx="18" stroke={ink} strokeOpacity="0.45" strokeDasharray="3 4" />

          {/* Parting line and ejector pins */}
          <path d="M58 222H322" stroke={coral} strokeOpacity="0.85" strokeWidth="1.2" strokeDasharray="7 5" />
          {[136, 160, 184, 208, 232].map((cx) => (
            <circle key={cx} cx={cx} cy="252" r="3" fill={ink} fillOpacity="0.5" />
          ))}

          {/* Guide pins */}
          {[
            [80, 152],
            [300, 152],
            [80, 292],
            [300, 292],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7" fill={backdrop} stroke={ink} strokeOpacity="0.6" strokeWidth="1.2" />
              <circle cx={cx} cy={cy} r="2.5" fill={coral} />
            </g>
          ))}

          {/* Vertical dimension */}
          <path d="M40 130v184M34 130h12M34 314h12" stroke={ink} strokeOpacity="0.35" />
          <path d="M40 130l-4 10h8zM40 314l-4-10h8z" fill={ink} fillOpacity="0.4" />

          {/* PPAP inspection checklist */}
          <rect x="350" y="50" width="176" height="84" rx="10" fill={mint} fillOpacity="0.08" stroke={mint} strokeOpacity="0.55" />
          <text x="364" y="70" fill={ink} fillOpacity={softText} fontSize="9" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1.3">
            PPAP // LEVELS 1–5
          </text>
          {[
            { y: 88, label: 'CMM INSPECTION' },
            { y: 104, label: 'T0 / T1 TRIAL' },
            { y: 120, label: 'PPAP DOCUMENTATION' },
          ].map((row) => (
            <g key={row.label}>
              <path d={`M364 ${row.y - 5} l4 4 l7 -8`} stroke={hi} strokeWidth="1.8" />
              <text x="382" y={row.y} fill={ink} fillOpacity="0.78" fontSize="8.5" fontFamily="Inter, sans-serif" letterSpacing="1.1">
                {row.label}
              </text>
            </g>
          ))}

          {/* CMM probe arm */}
          <rect x="448" y="330" width="40" height="10" rx="3" fill={coral} fillOpacity="0.25" stroke={coral} strokeWidth="1.3" />
          <path d="M468 330V250L392 210L308 200L284 202" stroke={ink} strokeOpacity="0.65" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="468" cy="250" r="6" fill={backdrop} stroke={mint} strokeWidth="1.6" />
          <circle cx="392" cy="210" r="5" fill={backdrop} stroke={mint} strokeWidth="1.6" />
          <circle cx="308" cy="200" r="5" fill={backdrop} stroke={mint} strokeWidth="1.6" />
          <circle cx="282" cy="202" r="4.5" fill={hi} stroke={backdrop} strokeWidth="1.2" />
          <text
            x="474"
            y="188"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="9"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.4"
          >
            CMM PROBE
          </text>
          <path d="M458 194 L444 216" stroke={ink} strokeOpacity="0.3" strokeDasharray="2 3" />
          <text
            x="468"
            y="360"
            textAnchor="middle"
            fill={ink}
            fillOpacity={softText}
            fontSize="8.5"
            fontFamily="Inter, sans-serif"
            letterSpacing="1.3"
          >
            CMM DATUM
          </text>

          <text x="28" y="388" fill={ink} fillOpacity={softText} fontSize="9" fontFamily="Inter, sans-serif" letterSpacing="1.4">
            CAVITY SIDE // TOOLING GEOMETRY
          </text>
        </g>
      )}
    </svg>
  )
}
