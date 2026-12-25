import type { LucideIcon } from 'lucide-react'
import { Crosshair, Factory, Lightbulb, Ruler } from 'lucide-react'

export const visionStatement =
  'To be the integrated engineering partner mobility and product teams turn to when an ambitious idea needs to reach production with clarity, precision and confidence.'

export const missionStatement =
  'To connect styling, digital engineering, physical validation and production preparation in one disciplined workflow — delivering practical, manufacturable outcomes at every stage.'

export interface PhilosophyPillar {
  index: string
  title: string
  text: string
  icon: LucideIcon
}

export const philosophyPillars: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Practical Engineering',
    text: 'Decisions grounded in packaging, assembly and real-world constraints — not aesthetics alone.',
    icon: Ruler,
  },
  {
    index: '02',
    title: 'Innovation With Intent',
    text: 'New approaches pursued where they improve performance, experience or manufacturability.',
    icon: Lightbulb,
  },
  {
    index: '03',
    title: 'Precision At Every Stage',
    text: 'Controlled surfaces, parametric CAD and disciplined documentation that hold up downstream.',
    icon: Crosshair,
  },
  {
    index: '04',
    title: 'Manufacturability First',
    text: 'Tooling, tolerances and production readiness considered long before release.',
    icon: Factory,
  },
]

export interface ApproachStep {
  index: string
  title: string
  text: string
}

export const approachSteps: ApproachStep[] = [
  {
    index: '01',
    title: 'Frame The Opportunity',
    text: 'Understand product targets, packaging constraints and reference architectures before geometry begins.',
  },
  {
    index: '02',
    title: 'Shape & Define',
    text: 'Develop Class-A surfaces and design intent alongside early feasibility and packaging checks.',
  },
  {
    index: '03',
    title: 'Engineer In Detail',
    text: 'Build parametric CAD, validate interfaces and prepare structured engineering release data.',
  },
  {
    index: '04',
    title: 'Prove Physically',
    text: 'Use POC builds to verify fit, form and function before committing to tooling.',
  },
  {
    index: '05',
    title: 'Release For Production',
    text: 'Align tooling packages, validation records and PPAP documentation for a controlled handover.',
  },
]
