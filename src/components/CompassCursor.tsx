import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export function CompassCursor() {
  const outerRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [enabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (hover: hover)').matches
      : false
  )
  const [label, setLabel] = useState<string | null>(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-compass-cursor')

    const outer = outerRef.current
    const dot = dotRef.current
    if (!outer || !dot) return

    const xOuter = gsap.quickTo(outer, 'x', { duration: 0.34, ease: 'power3.out' })
    const yOuter = gsap.quickTo(outer, 'y', { duration: 0.34, ease: 'power3.out' })
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' })

    const onMove = (e: MouseEvent) => {
      xOuter(e.clientX)
      yOuter(e.clientY)
      xDot(e.clientX)
      yDot(e.clientY)

      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest?.('[data-cursor]') as HTMLElement | null
      if (cursorEl) {
        const nextLabel = cursorEl.getAttribute('data-cursor') || 'VIEW'
        setLabel(nextLabel)
        setIsActive(true)
      } else {
        setLabel(null)
        setIsActive(false)
      }
    }

    const onLeave = () => {
      setIsActive(false)
      setLabel(null)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      document.body.classList.remove('has-compass-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Center hairline precision dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C59B6D] transition-transform duration-200 ${
          isActive ? 'h-1 w-1 scale-0' : 'h-1.5 w-1.5 scale-100'
        }`}
      />

      {/* Morphing rotating nautical degree ring */}
      <div
        ref={outerRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300 ${
          isActive ? 'h-[92px] w-[92px]' : 'h-7 w-7 opacity-60'
        }`}
      >
        <svg
          viewBox="0 0 100 100"
          className={`absolute inset-0 h-full w-full ${
            isActive ? 'compass-spin' : ''
          }`}
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill={isActive ? 'rgba(6, 13, 19, 0.42)' : 'none'}
            stroke={isActive ? '#C59B6D' : 'rgba(248, 250, 252, 0.45)'}
            strokeWidth={isActive ? '1' : '0.9'}
            strokeDasharray={isActive ? '2 3.5' : 'none'}
          />
          {isActive && (
            <>
              <line x1="50" y1="2" x2="50" y2="9" stroke="#C59B6D" strokeWidth="1.2" />
              <line x1="50" y1="91" x2="50" y2="98" stroke="#C59B6D" strokeWidth="1.2" />
              <line x1="2" y1="50" x2="9" y2="50" stroke="#C59B6D" strokeWidth="1.2" />
              <line x1="91" y1="50" x2="98" y2="50" stroke="#C59B6D" strokeWidth="1.2" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(248,250,252,0.16)" strokeWidth="0.6" />
              <text x="50" y="18" textAnchor="middle" fill="#C59B6D" fontSize="6" fontFamily="JetBrains Mono">
                000
              </text>
              <text x="84" y="52" textAnchor="middle" fill="#F8FAFC" fillOpacity="0.6" fontSize="6" fontFamily="JetBrains Mono">
                090
              </text>
              <text x="50" y="86" textAnchor="middle" fill="#F8FAFC" fillOpacity="0.6" fontSize="6" fontFamily="JetBrains Mono">
                180
              </text>
              <text x="16" y="52" textAnchor="middle" fill="#F8FAFC" fillOpacity="0.6" fontSize="6" fontFamily="JetBrains Mono">
                270
              </text>
            </>
          )}
        </svg>

        {isActive && label && (
          <span className="relative z-10 font-mono text-[8px] font-medium tracking-[0.22em] text-[#F8FAFC] uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
