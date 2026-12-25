import { motion, useReducedMotion } from 'framer-motion'

export default function AutomotiveCadViewport() {
  const prefersReducedMotion = useReducedMotion()
  
  const scanVariants = {
    animate: {
      y: [0, 400, 0],
      transition: { duration: 4, repeat: Infinity, ease: 'linear' as const }
    }
  }

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#21152B] p-6 shadow-2xl">
      {/* HUD Telemetry */}
      <div className="absolute left-4 top-4 font-mono text-[10px] text-luminous-mint/80 space-y-1 z-10">
        <div>SYS.BIW // CAD_CELL_04</div>
        <div>TOLERANCE: +/-0.05MM</div>
        <div>ROBOTIC_ARM_STATUS: ACTIVE</div>
      </div>

      {/* Simplified CAD Schematic Representation */}
      <svg viewBox="0 0 400 400" className="w-full h-full stroke-luminous-mint/30 fill-none">
        <path d="M50 300 L350 300 M100 250 L300 250 M150 200 L250 200" strokeWidth="2" />
        <rect x="50" y="150" width="300" height="150" rx="20" strokeWidth="2" />
        {/* Robotic Arm Representation */}
        <motion.path 
          initial={{ rotate: 0 }}
          animate={{ rotate: prefersReducedMotion ? 0 : [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          d="M300 300 L350 150 L380 100" 
          stroke="#D7FF3F" 
          strokeWidth="4" 
        />
      </svg>

      {/* Laser Scan Line */}
      {!prefersReducedMotion && (
        <motion.div
          variants={scanVariants}
          animate="animate"
          className="absolute inset-x-0 h-0.5 bg-luminous-mint shadow-[0_0_10px_#4DE1C1]"
        />
      )}
    </div>
  )
}