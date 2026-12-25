export interface SiteLink {
  label: string
  href: string
}

export const navLinks: SiteLink[] = [
  { label: 'Why BYI', href: '/why-byi' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Projects', href: '/projects' },
  { label: 'Resources', href: '/resources' },
]

export const engineeringServices: SiteLink[] = [
  { label: 'Benchmarking', href: '/services#benchmarking' },
  { label: 'Class-A Styling', href: '/services#class-a-styling' },
  { label: 'Detailed Design', href: '/services#detailed-design' },
  { label: 'POC Builds', href: '/services#poc-builds' },
  { label: 'Tooling & PPAP', href: '/services#tooling-ppap' },
]

export const companyLinks: SiteLink[] = [
  ...navLinks,
  { label: 'Contact', href: '/#contact' },
]

export const talkLink: SiteLink = {
  label: "Let's Talk",
  href: '/#contact',
}

export type BlueprintVariant = 'benchmarking' | 'styling' | 'design' | 'poc' | 'tooling'

export interface CapabilityDetail {
  index: string
  title: string
  description: string
  variant: BlueprintVariant
  icon: 'scan' | 'spline' | 'boxes' | 'flask' | 'wrench'
  href: string
}

export const capabilities: CapabilityDetail[] = [
  {
    index: '01',
    title: 'Benchmarking',
    description:
      'Teardown-led analysis of vehicles, systems and components to map architecture, materials and performance targets.',
    variant: 'benchmarking',
    icon: 'scan',
    href: '/#contact',
  },
  {
    index: '02',
    title: 'Class-A Styling',
    description:
      'Surface development and digital sculpting that turns design intent into continuous, highlight-ready geometry.',
    variant: 'styling',
    icon: 'spline',
    href: '/#contact',
  },
  {
    index: '03',
    title: 'Detailed Design',
    description:
      'CAD architecture, packaging and engineering release for components, assemblies and complete subsystems.',
    variant: 'design',
    icon: 'boxes',
    href: '/#contact',
  },
  {
    index: '04',
    title: 'POC Builds',
    description:
      'Rapid prototype builds and validation loops that prove fit, form and function before tooling commitments.',
    variant: 'poc',
    icon: 'flask',
    href: '/#contact',
  },
  {
    index: '05',
    title: 'Tooling & PPAP',
    description:
      'Production tooling coordination and PPAP documentation structured for a controlled manufacturing handover.',
    variant: 'tooling',
    icon: 'wrench',
    href: '/#contact',
  },
]

export type IndustryVariant = 'vehicles' | 'ev' | 'two-wheeler' | 'heavy' | 'industrial'

export interface IndustryDetail {
  index: string
  title: string
  description: string
  variant: IndustryVariant
}

export const industries: IndustryDetail[] = [
  {
    index: '01',
    title: 'Passenger & Commercial Vehicles',
    description: 'Body systems, interiors, exteriors and vehicle-level integration.',
    variant: 'vehicles',
  },
  {
    index: '02',
    title: 'Electric Vehicles',
    description: 'Packaging, thermal interfaces and electrified powertrain enablers.',
    variant: 'ev',
  },
  {
    index: '03',
    title: 'Two & Three Wheelers',
    description: 'Compact platforms, frame architecture and agile product development.',
    variant: 'two-wheeler',
  },
  {
    index: '04',
    title: 'Heavy & Agricultural Equipment',
    description: 'Durable structures, operator environments and rugged assemblies.',
    variant: 'heavy',
  },
  {
    index: '05',
    title: 'Industrial Products',
    description: 'Functional housings, mechanisms and production-ready product design.',
    variant: 'industrial',
  },
]

export interface ProcessStage {
  step: string
  title: string
  description: string
  outputs: string[]
  variant: BlueprintVariant | 'teardown' | 'cae'
}

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Teardown',
    description:
      'Deconstruct reference products and systems to understand architecture, interfaces and intent.',
    outputs: ['Benchmark map', 'Architecture breakdown', 'Target definition'],
    variant: 'teardown',
  },
  {
    step: '02',
    title: 'Class-A Styling',
    description:
      'Develop continuous, highlight-ready surfaces that balance expression with manufacturability.',
    outputs: ['Digital surface model', 'Curvature & highlight review', 'Packaging alignment'],
    variant: 'styling',
  },
  {
    step: '03',
    title: 'CAD & CAE',
    description:
      'Build parametric geometry and validate packaging, structure and performance digitally.',
    outputs: ['Parametric CAD', 'FE & performance checks', 'Release-ready drawings'],
    variant: 'cae',
  },
  {
    step: '04',
    title: 'POC Build',
    description:
      'Prove fit, form and function through physical prototypes and iterative validation.',
    outputs: ['Prototype assembly', 'Fit & function review', 'Design refinement'],
    variant: 'poc',
  },
  {
    step: '05',
    title: 'Tooling & PPAP',
    description:
      'Prepare tooling packages and PPAP documentation for a controlled production handover.',
    outputs: ['Tooling package', 'Validation documentation', 'Production handover'],
    variant: 'tooling',
  },
]
