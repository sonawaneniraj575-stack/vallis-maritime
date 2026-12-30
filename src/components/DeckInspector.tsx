import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, X } from 'lucide-react'
import {
  MATERIAL_PALETTES,
  type MaterialId,
  type VesselRecord,
} from '../data/vessels'
import { MagneticButton } from './MagneticButton'

export type InspectorMode = 'materials' | 'inquiry'

interface DeckInspectorProps {
  open: boolean
  mode: InspectorMode
  activeMaterial: MaterialId
  contextLabel?: string
  vessel?: VesselRecord | null
  onChangeMode: (mode: InspectorMode) => void
  onChangeMaterial: (materialId: MaterialId) => void
  onClose: () => void
}

const MATERIAL_ORDER: MaterialId[] = ['teak', 'calacatta', 'bronze']

export function DeckInspector({
  open,
  mode,
  activeMaterial,
  contextLabel,
  vessel,
  onChangeMode,
  onChangeMaterial,
  onClose,
}: DeckInspectorProps) {
  const palette = MATERIAL_PALETTES[activeMaterial]
  const [submitted, setSubmitted] = useState(false)
  const [selectedCity, setSelectedCity] = useState('Monaco')
  const [selectedHull, setSelectedHull] = useState('95M — VM 014')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const handleClose = () => {
    setSubmitted(false)
    onClose()
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setSubmitted(false)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vallis Maritime Deck Inspector"
          className="fixed inset-0 z-[80] flex justify-end"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#060D13]/72 backdrop-blur-sm"
          />

          {/* Glassmorphic Architectural Slide-Over Panel */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-[rgba(226,232,240,0.18)] bg-[#060D13]/88 text-[#F8FAFC] backdrop-blur-2xl"
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[rgba(226,232,240,0.12)] bg-[#060D13]/92 px-6 py-5 backdrop-blur-xl md:px-8">
              <div>
                <div className="font-mono text-[9px] tracking-[0.24em] text-[#C59B6D] uppercase">
                  {contextLabel ?? (vessel ? vessel.name : 'Specification Dossier')}
                </div>
                <div className="mt-1 font-display text-sm font-medium tracking-[0.14em] uppercase">
                  Glassmorphic Deck Inspector
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                data-cursor="CLOSE"
                aria-label="Close inspector"
                className="flex h-9 w-9 items-center justify-center border border-[rgba(226,232,240,0.18)] text-[#F8FAFC] transition-colors hover:border-[#C59B6D] hover:text-[#C59B6D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 border-b border-[rgba(226,232,240,0.12)] font-mono text-[10px] tracking-[0.2em] uppercase">
              {(
                [
                  { id: 'materials', label: 'Material Palettes' },
                  { id: 'inquiry', label: 'Private Briefing' },
                ] as const
              ).map((tab) => {
                const active = mode === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onChangeMode(tab.id)}
                    data-cursor="TAB"
                    className={`relative py-4 transition-colors ${
                      active ? 'text-[#F8FAFC]' : 'text-[#7A8B99] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId="inspector-mode-underline"
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C59B6D]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Body */}
            <div className="flex-1 px-6 py-7 md:px-8">
              <AnimatePresence mode="wait">
                {mode === 'materials' ? (
                  <motion.div
                    key="materials-panel"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    {/* Vessel Summary Strip if opened from a vessel */}
                    {vessel && (
                      <div className="mb-7 grid grid-cols-3 border border-[rgba(226,232,240,0.12)] bg-[#0E1A24]/60 divide-x divide-[rgba(226,232,240,0.12)]">
                        <div className="p-3">
                          <div className="font-mono text-[8px] tracking-[0.18em] text-[#7A8B99] uppercase">
                            Vessel
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-[#F8FAFC]">
                            {vessel.loa}
                          </div>
                        </div>
                        <div className="p-3">
                          <div className="font-mono text-[8px] tracking-[0.18em] text-[#7A8B99] uppercase">
                            Tonnage
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-[#F8FAFC]">
                            {vessel.gt}
                          </div>
                        </div>
                        <div className="p-3">
                          <div className="font-mono text-[8px] tracking-[0.18em] text-[#7A8B99] uppercase">
                            Range
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-[#C59B6D]">
                            {vessel.range}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Material Selector Buttons */}
                    <div className="grid grid-cols-3 border border-[rgba(226,232,240,0.12)] divide-x divide-[rgba(226,232,240,0.12)]">
                      {MATERIAL_ORDER.map((id) => {
                        const item = MATERIAL_PALETTES[id]
                        const active = id === activeMaterial
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onChangeMaterial(id)}
                            data-cursor="SELECT"
                            className={`relative px-3 py-3.5 text-left transition-colors ${
                              active
                                ? 'bg-[#C59B6D]/16 text-[#F8FAFC]'
                                : 'text-[#7A8B99] hover:bg-[#0E1A24]/60 hover:text-[#F8FAFC]'
                            }`}
                          >
                            <div className="font-mono text-[8px] tracking-[0.16em] text-[#C59B6D]">
                              {item.code}
                            </div>
                            <div className="mt-1 font-display text-[11px] font-medium tracking-[0.04em] uppercase">
                              {item.name}
                            </div>
                            {active && (
                              <motion.span
                                layoutId="drawer-mat-indicator"
                                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C59B6D]"
                              />
                            )}
                          </button>
                        )
                      })}
                    </div>

                    {/* Preview Photograph */}
                    <div className="mt-6 overflow-hidden border border-[rgba(226,232,240,0.12)] bg-[#0E1A24]">
                      <div className="aspect-[16/10] overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={palette.id}
                            src={palette.image}
                            alt={palette.name}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="h-full w-full object-cover object-center grade-slate"
                          />
                        </AnimatePresence>
                      </div>
                      <div className="flex items-center justify-between border-t border-[rgba(226,232,240,0.12)] px-4 py-2.5 font-mono text-[8px] tracking-[0.2em] text-[#7A8B99] uppercase">
                        <span>{palette.origin}</span>
                        <span className="text-[#C59B6D] tabular-nums">
                          {palette.coordinates}
                        </span>
                      </div>
                    </div>

                    {/* Editorial Copy */}
                    <div className="mt-6">
                      <h3 className="font-display text-2xl font-medium tracking-[0.06em] uppercase">
                        {palette.name}
                      </h3>
                      <p className="mt-1 font-editorial text-lg italic text-[#C59B6D]">
                        {palette.subtitle}
                      </p>
                      <p className="mt-4 font-editorial text-lg leading-relaxed text-[#F8FAFC]/80">
                        {palette.description}
                      </p>
                    </div>

                    {/* Tactile Swatch Matrix */}
                    <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {palette.swatches.map((sw) => (
                        <div
                          key={sw.label}
                          className="border border-[rgba(226,232,240,0.12)] p-2"
                        >
                          <div
                            className="h-10 w-full"
                            style={{ backgroundColor: sw.hex }}
                          />
                          <div className="mt-2 font-mono text-[8px] tracking-[0.1em] text-[#F8FAFC] uppercase">
                            {sw.label}
                          </div>
                          <div className="font-mono text-[8px] text-[#7A8B99] tabular-nums">
                            {sw.hex}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Technical Data Table */}
                    <div className="mt-7 divide-y divide-[rgba(226,232,240,0.12)] border-t border-b border-[rgba(226,232,240,0.12)] font-mono text-[10px]">
                      <div className="flex justify-between py-3">
                        <span className="tracking-[0.16em] text-[#7A8B99] uppercase">Finish</span>
                        <span className="text-right text-[#F8FAFC]">{palette.finish}</span>
                      </div>
                      <div className="flex justify-between py-3">
                        <span className="tracking-[0.16em] text-[#7A8B99] uppercase">Density</span>
                        <span className="text-right text-[#F8FAFC]">{palette.density}</span>
                      </div>
                      <div className="flex justify-between py-3">
                        <span className="tracking-[0.16em] text-[#7A8B99] uppercase">Acoustic</span>
                        <span className="text-right text-[#F8FAFC]">{palette.acousticRating}</span>
                      </div>
                      {palette.specs.map((s) => (
                        <div key={s.label} className="flex justify-between py-3">
                          <span className="tracking-[0.16em] text-[#7A8B99] uppercase">
                            {s.label}
                          </span>
                          <span className="text-right text-[#C59B6D] tabular-nums">
                            {s.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      <MagneticButton
                        onClick={() => onChangeMode('inquiry')}
                        cursorLabel="REQUEST"
                        className="inline-flex w-full items-center justify-between border border-[#C59B6D] bg-[#C59B6D]/14 px-6 py-4 font-mono text-[10px] tracking-[0.22em] text-[#F8FAFC] uppercase transition-colors hover:bg-[#C59B6D] hover:text-[#060D13]"
                      >
                        <span>Request Physical Sample Case</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="inquiry-panel"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    {submitted ? (
                      <div className="flex flex-col items-start border border-[#C59B6D]/45 bg-[#0E1A24]/60 p-8">
                        <span className="flex h-10 w-10 items-center justify-center border border-[#C59B6D] text-[#C59B6D]">
                          <Check className="h-5 w-5" />
                        </span>
                        <div className="mt-6 font-mono text-[10px] tracking-[0.24em] text-[#C59B6D] uppercase">
                          Dossier Logged · Ref #VM-2026-842
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-medium tracking-[0.04em] uppercase">
                          Private Briefing Scheduled
                        </h3>
                        <p className="mt-4 font-editorial text-xl italic leading-relaxed text-[#F8FAFC]/80">
                          Thank you, {name}. Our senior naval architect in{' '}
                          {selectedCity} will reach out confidentially regarding{' '}
                          {selectedHull} and your {palette.name} sample case.
                        </p>
                        <button
                          type="button"
                          onClick={handleClose}
                          className="mt-8 border border-[rgba(226,232,240,0.22)] px-6 py-3 font-mono text-[10px] tracking-[0.22em] uppercase hover:border-[#C59B6D] hover:text-[#C59B6D]"
                        >
                          Return to Vessel
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                          <div className="font-mono text-[10px] tracking-[0.22em] text-[#C59B6D] uppercase">
                            Confidential Commission Desk
                          </div>
                          <p className="mt-2 font-editorial text-xl italic text-[#F8FAFC]/80">
                            Arrange an off-market review of naval blueprints, build
                            slot availability, and physical interior sample boxes.
                          </p>
                        </div>

                        <div>
                          <label className="block font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase">
                            Hull Commission
                          </label>
                          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {['95M — VM 014', '98M — VM 017', '104M+ Bespoke'].map(
                              (hull) => (
                                <button
                                  key={hull}
                                  type="button"
                                  onClick={() => setSelectedHull(hull)}
                                  className={`border px-3 py-3 font-mono text-[9px] tracking-[0.14em] uppercase transition-colors ${
                                    selectedHull === hull
                                      ? 'border-[#C59B6D] bg-[#C59B6D]/16 text-[#F8FAFC]'
                                      : 'border-[rgba(226,232,240,0.14)] text-[#7A8B99] hover:border-[rgba(226,232,240,0.3)]'
                                  }`}
                                >
                                  {hull}
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase">
                            Preferred Briefing City
                          </label>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {['Monaco', 'Bremen', 'Zurich'].map((city) => (
                              <button
                                key={city}
                                type="button"
                                onClick={() => setSelectedCity(city)}
                                className={`border px-3 py-3 font-mono text-[9px] tracking-[0.16em] uppercase transition-colors ${
                                  selectedCity === city
                                    ? 'border-[#C59B6D] bg-[#C59B6D]/16 text-[#F8FAFC]'
                                    : 'border-[rgba(226,232,240,0.14)] text-[#7A8B99] hover:border-[rgba(226,232,240,0.3)]'
                                }`}
                              >
                                {city}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="briefing-name"
                            className="block font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase"
                          >
                            Principal or Representative
                          </label>
                          <input
                            id="briefing-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full name or family office"
                            className="mt-2 w-full border border-[rgba(226,232,240,0.16)] bg-[#0E1A24]/50 px-4 py-3.5 font-mono text-xs text-[#F8FAFC] placeholder-[#7A8B99]/50 focus:border-[#C59B6D] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="briefing-email"
                            className="block font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase"
                          >
                            Private Email
                          </label>
                          <input
                            id="briefing-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="office@domain.com"
                            className="mt-2 w-full border border-[rgba(226,232,240,0.16)] bg-[#0E1A24]/50 px-4 py-3.5 font-mono text-xs text-[#F8FAFC] placeholder-[#7A8B99]/50 focus:border-[#C59B6D] focus:outline-none"
                          />
                        </div>

                        <div className="border border-[rgba(226,232,240,0.12)] px-4 py-3 font-mono text-[9px] tracking-[0.16em] text-[#7A8B99]">
                          SELECTED INTERIOR SAMPLE:{' '}
                          <span className="text-[#C59B6D] uppercase">
                            {palette.name}
                          </span>
                        </div>

                        <MagneticButton
                          type="submit"
                          cursorLabel="SEND"
                          className="inline-flex w-full items-center justify-between border border-[#C59B6D] bg-[#C59B6D] px-6 py-4 font-mono text-[10px] font-medium tracking-[0.24em] text-[#060D13] uppercase transition-colors hover:bg-[#F8FAFC] hover:border-[#F8FAFC]"
                        >
                          <span>Dispatch Private Request</span>
                          <ArrowRight className="h-4 w-4" />
                        </MagneticButton>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
