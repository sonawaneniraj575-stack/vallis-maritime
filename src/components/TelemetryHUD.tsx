import { useEffect, useState } from 'react'
import { TELEMETRY_WAYPOINTS } from '../data/vessels'

interface TelemetryHUDProps {
  activeSection: string
  onNavigate: (id: string) => void
}

const SECTION_META = [
  { id: 'hero', index: '01', label: 'BOW' },
  { id: 'manifesto', index: '02', label: 'ETHOS' },
  { id: 'fleet', index: '03', label: 'FLEET' },
  { id: 'blueprint', index: '04', label: 'X-RAY' },
  { id: 'atelier', index: '05', label: 'MAT' },
  { id: 'voyages', index: '06', label: 'LOG' },
]

function formatDMS(value: number, positive: string, negative: string): string {
  const dir = value >= 0 ? positive : negative
  const abs = Math.abs(value)
  const deg = Math.floor(abs)
  const min = Math.floor((abs - deg) * 60)
  return `${String(deg).padStart(2, '0')}°${String(min).padStart(2, '0')}'${dir}`
}

function interpolateWaypoints(p: number) {
  const clamped = Math.max(0, Math.min(1, p))
  for (let i = 0; i < TELEMETRY_WAYPOINTS.length - 1; i++) {
    const a = TELEMETRY_WAYPOINTS[i]
    const b = TELEMETRY_WAYPOINTS[i + 1]
    if (clamped >= a.progress && clamped <= b.progress) {
      const t = (clamped - a.progress) / (b.progress - a.progress || 1)
      return {
        lat: a.lat + (b.lat - a.lat) * t,
        lon: a.lon + (b.lon - a.lon) * t,
        depth: Math.round(a.depth + (b.depth - a.depth) * t),
        label: t < 0.5 ? a.label : b.label,
      }
    }
  }
  const last = TELEMETRY_WAYPOINTS[TELEMETRY_WAYPOINTS.length - 1]
  return { lat: last.lat, lon: last.lon, depth: last.depth, label: last.label }
}

export function TelemetryHUD({ activeSection, onNavigate }: TelemetryHUDProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const next = max > 0 ? window.scrollY / max : 0
      setProgress(Math.max(0, Math.min(1, next)))
      rafId = 0
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const telemetry = interpolateWaypoints(progress)
  const coordText = `${formatDMS(telemetry.lat, 'N', 'S')} ${formatDMS(telemetry.lon, 'E', 'W')}`
  const isLight = activeSection === 'manifesto'
  const activeIdx =
    SECTION_META.find((s) => s.id === activeSection)?.index ?? '01'

  return (
    <>
      {/* Desktop Fixed Right-Edge Architectural Telemetry Rail */}
      <aside
        aria-label="Nautical telemetry HUD"
        className={`fixed inset-y-0 right-0 z-40 hidden w-[68px] flex-col items-center justify-between border-l py-24 transition-colors duration-500 lg:flex ${
          isLight
            ? 'border-[rgba(6,13,19,0.12)] bg-[#F2F4F3]/75 text-[#060D13] backdrop-blur-sm'
            : 'border-[rgba(226,232,240,0.12)] bg-[#060D13]/65 text-[#F8FAFC] backdrop-blur-sm'
        }`}
      >
        {/* Live Coordinates (vertical) */}
        <div className="flex flex-col items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C59B6D] telemetry-pulse" />
          <span
            className="font-mono text-[9px] tracking-[0.2em] tabular-nums opacity-85"
            style={{ writingMode: 'vertical-rl' }}
          >
            {coordText}
          </span>
        </div>

        {/* Depth Sounder & Progress Track */}
        <div className="relative flex flex-1 flex-col items-center justify-center py-8">
          <div className="relative h-full max-h-[280px] w-px bg-[rgba(122,139,153,0.28)]">
            {/* Dynamic progress bronze bar */}
            <div
              className="absolute inset-x-0 top-0 origin-top bg-[#C59B6D]"
              style={{ height: `${progress * 100}%` }}
            />
            {/* Sounder horizontal tick array */}
            {Array.from({ length: 13 }).map((_, idx) => {
              const pct = (idx / 12) * 100
              const major = idx % 3 === 0
              const passed = progress * 100 >= pct - 2
              return (
                <span
                  key={idx}
                  className={`absolute right-full mr-1.5 h-px transition-colors duration-300 ${
                    major ? 'w-3' : 'w-1.5'
                  } ${
                    passed
                      ? 'bg-[#C59B6D]'
                      : isLight
                        ? 'bg-[#060D13]/25'
                        : 'bg-[#7A8B99]/40'
                  }`}
                  style={{ top: `${pct}%` }}
                />
              )
            })}
            {/* Live sounding pointer */}
            <div
              className="absolute -left-[3px] h-[7px] w-[7px] -translate-y-1/2 border border-[#C59B6D] bg-[#060D13]"
              style={{ top: `${progress * 100}%` }}
            />
          </div>

          {/* Section index dots */}
          <div className="mt-6 flex flex-col gap-2">
            {SECTION_META.map((sec) => {
              const active = sec.id === activeSection
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onNavigate(sec.id)}
                  title={`${sec.index} — ${sec.label}`}
                  data-cursor={sec.label}
                  className={`group flex items-center justify-center font-mono text-[8px] tracking-[0.14em] transition-colors ${
                    active
                      ? 'text-[#C59B6D]'
                      : isLight
                        ? 'text-[#060D13]/45 hover:text-[#060D13]'
                        : 'text-[#7A8B99]/60 hover:text-[#F8FAFC]'
                  }`}
                >
                  {sec.index}
                </button>
              )
            })}
          </div>
        </div>

        {/* Depth Readout */}
        <div className="flex flex-col items-center gap-1.5 font-mono">
          <span className="text-[8px] tracking-[0.2em] text-[#7A8B99]">
            DEPTH
          </span>
          <span className="text-[10px] tracking-[0.08em] text-[#C59B6D] tabular-nums">
            -{String(telemetry.depth).padStart(4, '0')}M
          </span>
          <span className="mt-1 text-[9px] tracking-[0.18em] opacity-60 tabular-nums">
            {activeIdx}/06
          </span>
        </div>
      </aside>

      {/* Mobile Compact Bottom Telemetry Strip */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex h-10 items-center justify-between border-t px-4 font-mono text-[9px] tracking-[0.16em] tabular-nums backdrop-blur-md transition-colors duration-500 lg:hidden ${
          isLight
            ? 'border-[rgba(6,13,19,0.12)] bg-[#F2F4F3]/92 text-[#060D13]'
            : 'border-[rgba(226,232,240,0.12)] bg-[#060D13]/90 text-[#F8FAFC]'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C59B6D]" />
          <span>{coordText}</span>
        </div>
        <div className="flex items-center gap-3 text-[#C59B6D]">
          <span>-{String(telemetry.depth).padStart(4, '0')}M</span>
          <span className="text-[#7A8B99]">{activeIdx}/06</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[rgba(226,232,240,0.1)]">
          <div
            className="h-full bg-[#C59B6D]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </>
  )
}
