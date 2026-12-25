const disciplines = [
  'Benchmarking & Teardown',
  'Class-A Surfacing',
  'BiW & Chassis CAD',
  'CAE & NVH Validation',
  'POC & Production Tooling'
]

export default function EngineeringStrip() {
  return (
    <section className="border-y border-orbit-aubergine/15 bg-porcelain py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 overflow-x-auto no-scrollbar">
        {disciplines.map((d: string, i: number) => (
          <div key={d} className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-ultraviolet">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-orbit-aubergine">
              {d}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}