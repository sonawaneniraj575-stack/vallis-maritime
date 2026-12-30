import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MATERIAL_PALETTES, type MaterialId } from '../data/vessels'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface AtelierSectionProps {
  onOpenInspector: (materialId: MaterialId) => void
}

const MATERIAL_ORDER: MaterialId[] = ['teak', 'calacatta', 'bronze']

export function AtelierSection({ onOpenInspector }: AtelierSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState<MaterialId>('teak')
  const palette = MATERIAL_PALETTES[selected]

  useGSAP(
    () => {
      gsap.from('.atelier-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="atelier"
      ref={sectionRef}
      className="relative w-full bg-[#0E1A24] text-[#F8FAFC] lg:pr-[68px]"
    >
      <div className="mx-auto max-w-[1680px] border-b border-[rgba(226,232,240,0.12)] px-5 py-24 md:px-10 md:py-36">
        {/* Header */}
        <div className="atelier-reveal mb-14 flex flex-col justify-between gap-6 border-b border-[rgba(226,232,240,0.12)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#C59B6D] uppercase">
              <span>05</span>
              <span>/</span>
              <span>Material Atelier</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[1.02] tracking-[0.04em] uppercase">
              Tactile{' '}
              <span className="font-editorial font-normal italic tracking-[0.02em] text-[#C59B6D] normal-case">
                Provenance
              </span>
            </h2>
          </div>

          <MagneticButton
            onClick={() => onOpenInspector(selected)}
            cursorLabel="DRAWER"
            className="inline-flex w-fit items-center gap-3 border border-[rgba(226,232,240,0.25)] px-6 py-3.5 font-mono text-[10px] tracking-[0.22em] text-[#F8FAFC] uppercase transition-colors hover:border-[#C59B6D] hover:bg-[#C59B6D] hover:text-[#060D13]"
          >
            <span>Open Deck Inspector</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Material Selector Tabs */}
        <div className="atelier-reveal grid grid-cols-1 border border-[rgba(226,232,240,0.12)] divide-y divide-[rgba(226,232,240,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {MATERIAL_ORDER.map((id) => {
            const item = MATERIAL_PALETTES[id]
            const active = selected === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                data-cursor="SWATCH"
                className={`relative px-6 py-6 text-left transition-colors ${
                  active
                    ? 'bg-[#060D13] text-[#F8FAFC]'
                    : 'bg-transparent text-[#7A8B99] hover:bg-[#060D13]/45 hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="atelier-active-bar"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#C59B6D]"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
                <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.22em]">
                  <span className={active ? 'text-[#C59B6D]' : 'text-[#7A8B99]'}>
                    {item.code}
                  </span>
                  <div className="flex gap-1.5">
                    {item.swatches.map((sw) => (
                      <span
                        key={sw.label}
                        className="h-2.5 w-2.5 border border-[rgba(248,250,252,0.2)]"
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-3 font-display text-lg font-medium tracking-[0.06em] uppercase">
                  {item.name}
                </div>
                <div className="mt-1 font-editorial text-base italic opacity-75">
                  {item.subtitle}
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Material Editorial Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div
            onClick={() => onOpenInspector(selected)}
            data-cursor="INSPECT"
            className="relative overflow-hidden border border-[rgba(226,232,240,0.12)] bg-[#060D13] lg:col-span-7"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={palette.id}
                  src={palette.image}
                  alt={palette.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center grade-slate"
                />
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between border-t border-[rgba(226,232,240,0.12)] px-5 py-3.5 font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase">
              <span>{palette.origin}</span>
              <span className="text-[#C59B6D] tabular-nums">{palette.coordinates}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={palette.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="font-mono text-[10px] tracking-[0.24em] text-[#C59B6D] uppercase">
                  {palette.code} · {palette.deckAllocation}
                </div>
                <h3 className="mt-3 font-display text-3xl font-medium tracking-[0.06em] uppercase">
                  {palette.name}
                </h3>
                <p className="mt-5 font-editorial text-xl italic leading-relaxed text-[#F8FAFC]/82">
                  {palette.description}
                </p>

                {/* Swatch Strip */}
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {palette.swatches.map((sw) => (
                    <div
                      key={sw.label}
                      className="border border-[rgba(226,232,240,0.12)] p-2.5"
                    >
                      <div
                        className="h-9 w-full border border-[rgba(248,250,252,0.1)]"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <div className="mt-2 font-mono text-[8px] tracking-[0.14em] text-[#F8FAFC]/80 uppercase">
                        {sw.label}
                      </div>
                      <div className="mt-0.5 font-mono text-[8px] text-[#7A8B99] tabular-nums">
                        {sw.hex}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technical Specs Table */}
                <div className="mt-8 divide-y divide-[rgba(226,232,240,0.12)] border-t border-b border-[rgba(226,232,240,0.12)]">
                  {palette.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-3.5 font-mono text-[10px]"
                    >
                      <span className="tracking-[0.18em] text-[#7A8B99] uppercase">
                        {spec.label}
                      </span>
                      <span className="tracking-[0.06em] text-[#F8FAFC] tabular-nums">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8">
              <MagneticButton
                onClick={() => onOpenInspector(selected)}
                cursorLabel="SPEC"
                className="inline-flex w-full items-center justify-between border border-[#C59B6D] px-6 py-4 font-mono text-[10px] tracking-[0.22em] text-[#C59B6D] uppercase transition-colors hover:bg-[#C59B6D] hover:text-[#060D13]"
              >
                <span>Inspect Full {palette.name} Dossier</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
