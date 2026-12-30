import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import {
  BLUEPRINT_DECKS,
  type BlueprintDeck,
  type MaterialId,
} from '../data/vessels'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface DeckBlueprintProps {
  onInspectDeck: (materialId: MaterialId, deckLabel: string) => void
}

export function DeckBlueprint({ onInspectDeck }: DeckBlueprintProps) {
  const wrapperRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [scanProgress, setScanProgress] = useState(0.18)

  useGSAP(
    () => {
      const trigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          setScanProgress(self.progress)
        },
      })

      return () => {
        trigger.kill()
      }
    },
    { scope: wrapperRef }
  )

  // Determine active deck based on scan sweep progress
  const activeDeck: BlueprintDeck =
    BLUEPRINT_DECKS.find(
      (d) => scanProgress >= d.rangeStart && scanProgress <= d.rangeEnd
    ) ??
    (scanProgress < BLUEPRINT_DECKS[0].rangeStart
      ? BLUEPRINT_DECKS[0]
      : BLUEPRINT_DECKS[BLUEPRINT_DECKS.length - 1])

  // Sweep X-coordinate from Bow (x=880) to Stern (x=72)
  const scanX = 880 - scanProgress * 808

  return (
    <section
      id="blueprint"
      ref={wrapperRef}
      className="relative h-[250vh] w-full bg-[#060D13] text-[#F8FAFC] lg:pr-[68px]"
    >
      {/* Sticky Viewport Stage inside 250vh container */}
      <div
        ref={pinRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden border-b border-[rgba(226,232,240,0.12)] px-5 py-20 md:px-10 md:py-24"
      >
        {/* Background Precision Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(226,232,240,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.6) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Top Blueprint Title Row */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-wrap items-end justify-between gap-4 border-b border-[rgba(226,232,240,0.12)] pb-5">
          <div>
            <div className="mb-2 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#C59B6D] uppercase">
              <span>04</span>
              <span>/</span>
              <span>Interactive Multi-Deck X-Ray</span>
            </div>
            <h2 className="font-display text-2xl font-medium tracking-[0.08em] uppercase sm:text-3xl md:text-4xl">
              M/Y Vallis 95{' '}
              <span className="font-editorial font-normal italic tracking-[0.02em] text-[#7A8B99] normal-case">
                Profile Schematic
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono text-[10px] tracking-[0.2em] text-[#7A8B99] uppercase tabular-nums">
            <div className="hidden sm:block">
              <span className="text-[#7A8B99]/70">SCAN: </span>
              <span className="text-[#C59B6D]">
                {String(Math.round((1 - scanProgress) * 95)).padStart(2, '0')}.0 M
              </span>
            </div>
            <div>
              <span className="text-[#7A8B99]/70">SWEEP: </span>
              <span className="text-[#F8FAFC]">
                {String(Math.round(scanProgress * 100)).padStart(3, '0')}%
              </span>
            </div>
            <span className="hidden border border-[rgba(226,232,240,0.16)] px-2.5 py-1 text-[9px] text-[#C59B6D] md:inline">
              BOW → STERN
            </span>
          </div>
        </div>

        {/* Center High-Precision Vector Superyacht Side-Profile Blueprint */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col items-center justify-center py-4">
          <div className="relative w-full" data-cursor="SCAN">
            <svg
              viewBox="0 0 980 390"
              className="h-auto w-full max-h-[44vh] overflow-visible"
              role="img"
              aria-label="95-meter Vallis superyacht side-profile architectural blueprint"
            >
              <defs>
                {/* Glow filter for bronze X-ray scan beam */}
                <linearGradient id="scanBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C59B6D" stopOpacity="0" />
                  <stop offset="48%" stopColor="#C59B6D" stopOpacity="0.22" />
                  <stop offset="50%" stopColor="#C59B6D" stopOpacity="0.95" />
                  <stop offset="52%" stopColor="#C59B6D" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#C59B6D" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="hullFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0E1A24" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#060D13" stopOpacity="0.98" />
                </linearGradient>

                <clipPath id="hullClip">
                  <path d="M 70 218 L 106 296 L 800 296 C 858 296 894 272 908 248 L 892 246 C 864 236 854 206 878 190 L 728 190 L 690 148 L 540 148 L 505 112 L 320 112 L 290 148 L 235 148 L 200 184 L 118 184 L 94 218 Z" />
                </clipPath>
              </defs>

              {/* Station Ruler Scale Top */}
              <g fontFamily="JetBrains Mono" fontSize="8" fill="#7A8B99" fillOpacity="0.6">
                <line x1="70" y1="36" x2="908" y2="36" stroke="rgba(226,232,240,0.16)" strokeWidth="0.7" />
                {Array.from({ length: 10 }).map((_, i) => {
                  const x = 70 + i * 93.1
                  const meter = i * 10
                  return (
                    <g key={i}>
                      <line x1={x} y1="31" x2={x} y2="41" stroke="rgba(226,232,240,0.28)" strokeWidth="0.7" />
                      <text x={x} y="24" textAnchor="middle">
                        FR-{String(meter).padStart(2, '0')}
                      </text>
                    </g>
                  )
                })}
                <text x="72" y="346" fill="#C59B6D" fontSize="8">
                  STERN · 00.0 M
                </text>
                <text x="908" y="346" textAnchor="end" fill="#C59B6D" fontSize="8">
                  BOW · 95.0 M
                </text>
              </g>

              {/* Waterline Datum */}
              <line
                x1="20"
                y1="258"
                x2="960"
                y2="258"
                stroke="#C59B6D"
                strokeOpacity="0.45"
                strokeWidth="0.8"
                strokeDasharray="6 6"
              />
              <text
                x="24"
                y="251"
                fill="#C59B6D"
                fillOpacity="0.72"
                fontFamily="JetBrains Mono"
                fontSize="7.5"
              >
                DWL ±0.00M
              </text>

              {/* Mast & Radar Array Silhouette */}
              <g stroke="rgba(248,250,252,0.45)" strokeWidth="1" fill="none">
                <path d="M 412 112 L 424 56 L 444 56 L 456 112" />
                <line x1="434" y1="56" x2="434" y2="38" />
                <line x1="406" y1="74" x2="464" y2="74" />
                <ellipse cx="422" cy="88" rx="9" ry="7" strokeOpacity="0.65" />
                <ellipse cx="448" cy="88" rx="9" ry="7" strokeOpacity="0.65" />
                <circle cx="434" cy="40" r="2.2" fill="#C59B6D" stroke="none" />
              </g>

              {/* Main Hull & Superstructure Vector Body */}
              <path
                d="M 70 218 L 106 296 L 800 296 C 858 296 894 272 908 248 L 892 246 C 864 236 854 206 878 190 L 728 190 L 690 148 L 540 148 L 505 112 L 320 112 L 290 148 L 235 148 L 200 184 L 118 184 L 94 218 Z"
                fill="url(#hullFill)"
                stroke="rgba(248,250,252,0.7)"
                strokeWidth="1.25"
              />

              {/* Internal Architectural Deck Lines */}
              <g stroke="rgba(226,232,240,0.24)" strokeWidth="0.8" fill="none">
                {/* Deck 03 Main */}
                <line x1="118" y1="222" x2="862" y2="222" />
                {/* Deck 02 Lower */}
                <line x1="94" y1="258" x2="858" y2="258" strokeDasharray="3 3" />
                {/* Deck 04 Owner */}
                <line x1="200" y1="190" x2="728" y2="190" />
                {/* Deck 05 Bridge */}
                <line x1="290" y1="148" x2="690" y2="148" />
                {/* Structural vertical bulkheads */}
                {[180, 266, 355, 445, 535, 625, 715, 795].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1={x > 690 ? 190 : 148}
                    x2={x}
                    y2={296}
                    stroke="rgba(226,232,240,0.1)"
                    strokeWidth="0.7"
                  />
                ))}
                {/* Window ribbon slots */}
                <rect x="462" y="158" width="186" height="18" strokeOpacity="0.45" />
                <rect x="332" y="122" width="144" height="14" strokeOpacity="0.45" />
                <rect x="190" y="198" width="320" height="14" strokeOpacity="0.35" />
                {/* Bulbous bow curve detail */}
                <path d="M 800 296 C 858 296 894 282 908 258" strokeOpacity="0.4" />
                {/* Stern transom stairs */}
                <path d="M 70 218 L 104 218 L 122 258 L 96 292" strokeOpacity="0.45" />
                {/* Propeller & thruster circles */}
                <circle cx="152" cy="296" r="10" stroke="#C59B6D" strokeOpacity="0.45" />
                <circle cx="776" cy="276" r="7" stroke="#C59B6D" strokeOpacity="0.45" />
                {/* Anchor pocket */}
                <polygon points="834,205 848,205 844,218 830,218" strokeOpacity="0.5" />
                {/* Helideck 'H' indicator line */}
                <line x1="252" y1="145" x2="310" y2="145" stroke="#C59B6D" strokeWidth="1.2" strokeOpacity="0.75" />
              </g>

              {/* Illuminated Deck X-Ray Zones */}
              {BLUEPRINT_DECKS.map((deck) => {
                const isActive = deck.id === activeDeck.id
                return (
                  <g
                    key={deck.id}
                    className="cursor-pointer"
                    onClick={() => onInspectDeck(deck.materialId, deck.title)}
                  >
                    <path
                      d={deck.zonePath}
                      fill={isActive ? 'rgba(197, 155, 109, 0.24)' : 'rgba(197, 155, 109, 0.03)'}
                      stroke={isActive ? '#C59B6D' : 'rgba(226,232,240,0.16)'}
                      strokeWidth={isActive ? 1.5 : 0.7}
                      className="transition-all duration-500"
                    />
                    {/* Active Deck Anchor Node */}
                    <circle
                      cx={deck.calloutX}
                      cy={deck.calloutY}
                      r={isActive ? 5.5 : 3}
                      fill={isActive ? '#C59B6D' : '#060D13'}
                      stroke="#C59B6D"
                      strokeWidth="1.1"
                      className="transition-all duration-300"
                    />
                    {isActive && (
                      <>
                        <circle
                          cx={deck.calloutX}
                          cy={deck.calloutY}
                          r="13"
                          fill="none"
                          stroke="#C59B6D"
                          strokeOpacity="0.55"
                          strokeWidth="0.9"
                        />
                        <line
                          x1={deck.calloutX}
                          y1={deck.calloutY}
                          x2={deck.calloutX}
                          y2={deck.calloutY < 200 ? 64 : 330}
                          stroke="#C59B6D"
                          strokeWidth="0.9"
                          strokeDasharray="3 3"
                        />
                        <text
                          x={deck.calloutX + 8}
                          y={deck.calloutY < 200 ? 74 : 326}
                          fill="#C59B6D"
                          fontFamily="JetBrains Mono"
                          fontSize="9"
                          letterSpacing="1.6"
                        >
                          {deck.index} · {deck.title.toUpperCase()}
                        </text>
                      </>
                    )}
                  </g>
                )
              })}

              {/* Sweeping Burnished Bronze Scan-Line Beam */}
              <g clipPath="url(#hullClip)">
                <rect
                  x={scanX - 58}
                  y="90"
                  width="116"
                  height="230"
                  fill="url(#scanBeamGrad)"
                />
              </g>
              <line
                x1={scanX}
                y1="44"
                x2={scanX}
                y2="328"
                stroke="#C59B6D"
                strokeWidth="1.5"
              />
              <polygon
                points={`${scanX - 5},44 ${scanX + 5},44 ${scanX},52`}
                fill="#C59B6D"
              />
              <polygon
                points={`${scanX - 5},328 ${scanX + 5},328 ${scanX},320`}
                fill="#C59B6D"
              />

              {/* Bottom Overall Dimension Line */}
              <g stroke="rgba(226,232,240,0.22)" strokeWidth="0.7">
                <line x1="70" y1="364" x2="908" y2="364" />
                <line x1="70" y1="358" x2="70" y2="370" />
                <line x1="908" y1="358" x2="908" y2="370" />
              </g>
              <text
                x="489"
                y="379"
                textAnchor="middle"
                fill="#7A8B99"
                fontFamily="JetBrains Mono"
                fontSize="8.5"
                letterSpacing="2"
              >
                LOA 95.0 M — BEAM 14.8 M — DRAFT 4.25 M
              </text>
            </svg>
          </div>

          {/* Deck Selector Pills (Razor Hairline Grid) */}
          <div className="mt-4 grid w-full grid-cols-2 border border-[rgba(226,232,240,0.12)] divide-x divide-y divide-[rgba(226,232,240,0.12)] md:grid-cols-4 md:divide-y-0">
            {BLUEPRINT_DECKS.map((deck) => {
              const active = deck.id === activeDeck.id
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => onInspectDeck(deck.materialId, deck.title)}
                  data-cursor="DECK"
                  className={`flex flex-col items-start px-4 py-3 text-left transition-colors md:px-5 md:py-4 ${
                    active
                      ? 'bg-[#C59B6D]/14 text-[#F8FAFC]'
                      : 'bg-transparent text-[#7A8B99] hover:bg-[#0E1A24] hover:text-[#F8FAFC]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono text-[9px] tracking-[0.2em]">
                    <span className={active ? 'text-[#C59B6D]' : 'text-[#7A8B99]'}>
                      {deck.index}
                    </span>
                    <span className="tabular-nums opacity-70">{deck.area}</span>
                  </div>
                  <div className="mt-1.5 font-display text-xs font-medium tracking-[0.06em] uppercase sm:text-[13px]">
                    {deck.title}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Bottom Active Deck Staggered Technical Callout */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-end gap-6 border-t border-[rgba(226,232,240,0.12)] pt-5 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="font-mono text-[9px] tracking-[0.24em] text-[#C59B6D] uppercase">
              {activeDeck.deckLevel} · {activeDeck.frameSpan}
            </div>
            <h3 className="mt-1 font-display text-xl font-medium tracking-[0.05em] text-[#F8FAFC] sm:text-2xl">
              {activeDeck.title}
            </h3>
            <p className="mt-2 max-w-xl font-editorial text-lg italic leading-snug text-[#F8FAFC]/78">
              {activeDeck.summary}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-[rgba(226,232,240,0.12)] pt-4 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            {activeDeck.telemetry.map((t) => (
              <div key={t.label}>
                <div className="font-mono text-[8px] tracking-[0.18em] text-[#7A8B99] uppercase">
                  {t.label}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#F8FAFC] tabular-nums">
                  {t.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex md:col-span-2 md:justify-end">
            <MagneticButton
              onClick={() => onInspectDeck(activeDeck.materialId, activeDeck.title)}
              cursorLabel="PALETTE"
              className="inline-flex items-center gap-2.5 border border-[#C59B6D] px-5 py-3 font-mono text-[9px] tracking-[0.2em] text-[#C59B6D] uppercase transition-colors hover:bg-[#C59B6D] hover:text-[#060D13]"
            >
              <span>Inspect Deck</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
