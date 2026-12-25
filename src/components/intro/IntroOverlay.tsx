import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true)

  const handleExit = () => {
    setIsVisible(false)
    setTimeout(onComplete, 600) // Match animation duration
  }

  useEffect(() => {
    // Safety timer (7 seconds)
    const timer = setTimeout(onComplete, 7000)
    
    // Accessibility: Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      onComplete()
      return
    }

    // Lock scroll
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = 'unset'
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#21152B]"
        >
          <video
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleExit}
            onError={handleExit}
            className="h-full w-full object-cover"
          >
            <source src="/intro.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <button
            onClick={handleExit}
            className="absolute bottom-10 right-10 z-[101] rounded-full border border-white/20 bg-[#21152B]/80 px-6 py-3 text-sm font-bold text-porcelain backdrop-blur-md transition-colors hover:bg-[#D7FF3F] hover:text-orbit-aubergine"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
