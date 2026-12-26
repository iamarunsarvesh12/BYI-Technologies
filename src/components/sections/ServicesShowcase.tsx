import { useLetsTalk } from '../../context/LetsTalkContext'
import { motion } from 'framer-motion'
import { serviceDetails } from '../../config/services'

export default function ServicesShowcase() {
  const { openModal } = useLetsTalk()

  return (
    <section id="services" className="relative bg-[#F4F3EC] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-acid-lime/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#21152B] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#21152B]" />
            BYI Technologies
          </div>
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-display font-bold leading-tight text-[#21152B] mb-6">
            CORE ENGINEERING SERVICES
          </h2>
          <p className="text-lg text-[#21152B]/70 max-w-2xl">
            Integrated engineering from concept to production. We turn complex challenges into production-ready reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceDetails.map((service, i) => (
            <motion.div 
              key={service.slug}
              whileHover={{ y: -6 }}
              className={`rounded-3xl p-8 flex flex-col justify-between border ${i === 0 ? 'bg-[#21152B] text-porcelain' : 'bg-white border-black/10 text-[#21152B]'}`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xl font-bold opacity-40">{service.index}</span>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${i === 0 ? 'bg-acid-lime/20 text-acid-lime' : 'bg-black/5 text-black/60'}`}>{service.tag}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 font-display">{service.title}</h3>
                <p className={`mb-6 text-sm leading-relaxed ${i === 0 ? 'text-porcelain/70' : 'text-[#21152B]/70'}`}>{service.description}</p>
                <ul className="space-y-2 mb-8">
                  {service.deliverables.slice(0, 3).map(d => (
                    <li key={d} className="flex items-center gap-2 text-xs font-medium opacity-60">
                      <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-acid-lime' : 'bg-black'}`} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={openModal}
                className={`text-sm font-bold border-b pb-1 w-fit transition-colors ${i === 0 ? 'border-acid-lime text-acid-lime hover:text-white hover:border-white' : 'border-[#21152B] text-[#21152B] hover:text-acid-lime hover:border-acid-lime'}`}
              >
                Discuss this service →
              </button>
            </motion.div>
          ))}
        </div>

        {/* Engineering Workflow Strip */}
        <div className="mt-24 bg-[#21152B] rounded-2xl p-8 text-porcelain flex flex-wrap justify-between items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em]">
            {['Concept', '3D CAD', 'Simulation', 'Prototyping', 'PPAP'].map((step, i) => (
                <div key={step} className="flex items-center gap-4">
                    <span className="text-acid-lime">0{i+1}</span>
                    <span>{step}</span>
                    {i < 4 && <div className="hidden lg:block w-12 h-px bg-white/20" />}
                </div>
            ))}
        </div>
      </div>
    </section>
  )
}