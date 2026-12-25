import { Boxes, FlaskConical, ScanSearch, Spline, Wrench, type LucideIcon } from 'lucide-react'
import type { CapabilityDetail } from '../../config/site'

const icons: Record<CapabilityDetail['icon'], LucideIcon> = {
  scan: ScanSearch,
  spline: Spline,
  boxes: Boxes,
  flask: FlaskConical,
  wrench: Wrench,
}

interface CapabilityIconProps {
  name: CapabilityDetail['icon']
  size?: number
  strokeWidth?: number
  className?: string
}

export default function CapabilityIcon({
  name,
  size = 19,
  strokeWidth = 1.8,
  className = '',
}: CapabilityIconProps) {
  const Icon = icons[name]
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />
}
