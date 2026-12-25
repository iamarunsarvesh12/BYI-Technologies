import type { CapabilityDetail, BlueprintVariant } from './site'

export type ServiceTheme = 'light' | 'dark'
export type ServiceAccent = 'ultraviolet' | 'luminous-mint' | 'acid-lime' | 'hyper-coral'

export interface ServiceDetail {
  index: string
  slug: string
  title: string
  tag: string
  description: string
  activities: string[]
  deliverables: string[]
  value: string
  ctaLabel: string
  icon: CapabilityDetail['icon']
  variant: BlueprintVariant
  theme: ServiceTheme
  accent: ServiceAccent
  drawingTitle: string
  drawingLeft: string
  drawingRight: string
}

export const serviceDetails: ServiceDetail[] = [
  {
    index: '01',
    slug: 'benchmarking',
    title: 'Benchmarking',
    tag: 'Reference Analysis',
    description:
      'Teardown-led analysis that reveals how a reference vehicle, system or component is built, what drives its cost and where value can be engineered in.',
    activities: [
      'Vehicle teardown and competitive benchmarking',
      '3D scanning and dimensional analysis',
      'Material characterization',
      'Bottom-up should-cost analysis',
      'Value Analysis and Value Engineering (VAVE)',
    ],
    deliverables: [
      'Teardown and benchmarking report',
      '3D scan data and dimensional comparison',
      'Material characterization summary',
      'Bottom-up should-cost model',
      'VAVE opportunity summary',
    ],
    value:
      'Gives engineering and commercial teams a shared, evidence-based view of the reference product — so architecture, cost drivers and improvement opportunities are understood before major development commitments are made.',
    ctaLabel: 'Discuss Benchmarking',
    icon: 'scan',
    variant: 'benchmarking',
    theme: 'light',
    accent: 'ultraviolet',
    drawingTitle: 'Teardown & Scan',
    drawingLeft: 'Reference assembly // exploded layers',
    drawingRight: 'Datum → dimensional map',
  },
  {
    index: '02',
    slug: 'class-a-styling',
    title: 'Class-A Styling',
    tag: 'Surface Development',
    description:
      'Industrial design and digital sculpting that give design intent a continuous, highlight-ready surface — refined for both expression and production feasibility.',
    activities: [
      'Industrial design development',
      'Digital Class-A surface creation',
      'Surface curvature and quality analysis',
      'Ergonomics and hard-point packaging',
    ],
    deliverables: [
      'Industrial design concepts',
      'Digital Class-A surface models',
      'Curvature and highlight analysis',
      'Ergonomic and hard-point packaging review',
    ],
    value:
      'Turns design intent into production-conscious surfaces that respect ergonomics, packaging and hard points — creating a clear, reviewable surface definition for the engineering stages that follow.',
    ctaLabel: 'Discuss Class-A Styling',
    icon: 'spline',
    variant: 'styling',
    theme: 'dark',
    accent: 'acid-lime',
    drawingTitle: 'Surface Development',
    drawingLeft: 'Digital clay // highlight evaluation',
    drawingRight: 'Control hull → G2 continuity',
  },
  {
    index: '03',
    slug: 'detailed-design',
    title: 'Detailed Design',
    tag: 'CAD · CAE · DFM',
    description:
      'Parametric CAD, structural analysis and design-for-manufacture engineering that turn surfaces and requirements into release-ready geometry.',
    activities: [
      'Body-in-White (BiW) design',
      'Chassis engineering',
      'Interior trim design',
      'Design for Manufacturing and Assembly (DFM/DFA)',
      'CAE crash and NVH analysis',
      'Structural simulations',
    ],
    deliverables: [
      'BiW and chassis CAD models',
      'Interior trim design data',
      'DFM/DFA review',
      'CAE crash and NVH analysis',
      'Structural simulation reports',
    ],
    value:
      'Provides release-ready geometry and simulation evidence that packaging, structure and trim can meet their intended requirements — so engineering decisions are validated before physical builds begin.',
    ctaLabel: 'Discuss Detailed Design',
    icon: 'boxes',
    variant: 'design',
    theme: 'light',
    accent: 'luminous-mint',
    drawingTitle: 'Structure & Simulation',
    drawingLeft: 'Parametric frame // package datum',
    drawingRight: 'CAD → CAE load path',
  },
  {
    index: '04',
    slug: 'poc-builds',
    title: 'POC Builds',
    tag: 'Prototype & Validation',
    description:
      'Physical prototypes, functional mules and test rigs that prove fit, form and function in the real world before tooling commitments are made.',
    activities: [
      'Functional mule fabrication',
      'Rapid prototyping',
      'Component fitment checks',
      'Physical test rigs',
    ],
    deliverables: [
      'Functional mule',
      'Rapid prototype components',
      'Component fitment report',
      'Physical test rig',
    ],
    value:
      'Reveals fit, form and function issues while changes are still fast and economical to make — giving teams physical evidence and practical feedback ahead of tooling.',
    ctaLabel: 'Discuss POC Builds',
    icon: 'flask',
    variant: 'poc',
    theme: 'dark',
    accent: 'hyper-coral',
    drawingTitle: 'Prototype Validation',
    drawingLeft: 'Test rig // prototype fitment',
    drawingRight: 'Load case → physical evidence',
  },
  {
    index: '05',
    slug: 'tooling-ppap',
    title: 'Tooling & PPAP',
    tag: 'Production Readiness',
    description:
      'Production tooling design, trial validation and PPAP documentation structured for a controlled, well-understood manufacturing handover.',
    activities: [
      'Die and mould design',
      'T0/T1 trials',
      'CMM inspection reports',
      'PPAP documentation and Levels 1–5',
    ],
    deliverables: [
      'Die and mould designs',
      'T0/T1 trial reports',
      'CMM inspection reports',
      'PPAP documentation, Levels 1–5',
    ],
    value:
      'Brings tooling geometry, measurement evidence and PPAP documentation together in one controlled handover — so manufacturing teams receive consistent data and production readiness is clearly demonstrated.',
    ctaLabel: 'Discuss Tooling & PPAP',
    icon: 'wrench',
    variant: 'tooling',
    theme: 'light',
    accent: 'ultraviolet',
    drawingTitle: 'Tooling & Inspection',
    drawingLeft: 'Cavity geometry // parting line',
    drawingRight: 'CMM → PPAP levels 1–5',
  },
]
