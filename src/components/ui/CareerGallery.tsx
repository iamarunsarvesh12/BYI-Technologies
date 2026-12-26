import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { careerSamples } from '../../data/careerSamples'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function CareerGallery() {
  const [selected, setSelected] = useState<number | null>(null)

  // Handle Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selected === null) return
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight') setSelected((prev) => (prev !== null ? (prev + 1) % careerSamples.length : null))
      if (e.key === 'ArrowLeft') setSelected((prev) => (prev !== null ? (prev - 1 + careerSamples.length) % careerSamples.length : null))
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selected])

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {careerSamples.map((item, idx) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -5 }}
            className={`group cursor-pointer bg-white rounded-3xl p-5 border border-black/5 hover:border-acid-lime transition-all ${
              idx % 3 === 0 ? 'lg:col-span-2' : ''
            }`}
            onClick={() => setSelected(idx)}
          >
            <div className="aspect-[4/3] w-full bg-slate-50 rounded-2xl overflow-hidden mb-4 p-4 flex items-center justify-center">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-contain mix-blend-multiply" 
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-orbit-aubergine/40">{item.id}</span>
              <span className="text-[10px] tracking-widest font-bold text-acid-lime bg-orbit-aubergine/5 px-2 py-1 rounded-full uppercase">{item.tag}</span>
            </div>
            <h3 className="font-display text-lg font-bold text-orbit-aubergine mt-2">{item.title}</h3>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-[92vw] max-w-2xl max-h-[86vh] rounded-3xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-10 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors"><X className="w-5 h-5 text-orbit-aubergine" /></button>
              
              <div className="h-[42vh] sm:h-[48vh] p-6 bg-slate-50 flex items-center justify-center relative">
                <img src={careerSamples[selected].image} className="max-h-full max-w-full object-contain" alt="" />
                <button onClick={(e) => { e.stopPropagation(); setSelected(p => (p !== null ? (p - 1 + careerSamples.length) % careerSamples.length : null))}} className="absolute left-4 p-2 bg-white/50 backdrop-blur rounded-full"><ChevronLeft /></button>
                <button onClick={(e) => { e.stopPropagation(); setSelected(p => (p !== null ? (p + 1) % careerSamples.length : null))}} className="absolute right-4 p-2 bg-white/50 backdrop-blur rounded-full"><ChevronRight /></button>
              </div>

              <div className="p-6 bg-orbit-aubergine text-porcelain">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-acid-lime font-bold tracking-widest text-[10px] uppercase bg-white/10 px-2 py-1 rounded">{careerSamples[selected].tag}</span>
                  <span className="font-mono text-xs text-white/50">{careerSamples[selected].id}</span>
                </div>
                <h3 className="font-display text-2xl font-bold mb-2">{careerSamples[selected].title}</h3>
                <p className="text-porcelain/70 leading-relaxed text-sm">{careerSamples[selected].caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
