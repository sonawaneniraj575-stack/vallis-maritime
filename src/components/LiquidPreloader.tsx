import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

interface LiquidPreloaderProps {
  onComplete: () => void
}

export function LiquidPreloader({ onComplete }: LiquidPreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const wavePathRef = useRef<SVGPathElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      const counter = { value: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true)
          onComplete()
        },
      })

      // 1. Measured keel-line counter & progress bar
      tl.to(counter, {
        value: 100,
        duration: 1.25,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
          }
        },
      })
        .to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: 1.25,
            ease: 'power2.inOut',
          },
          '<'
        )
        // 2. Subtle fade/lift of wordmark just before ocean parting wipe
        .to(
          contentRef.current,
          {
            y: -28,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.in',
          },
          '-=0.1'
        )
        // 3. Liquid SVG wave crest morph & upward curtain wipe revealing hero vessel
        .to(
          wavePathRef.current,
          {
            attr: {
              d: 'M 0 0 L 1440 0 L 1440 420 Q 1080 560 720 420 T 0 440 Z',
            },
            duration: 0.55,
            ease: 'power2.in',
          },
          '-=0.22'
        )
        .to(
          wavePathRef.current,
          {
            attr: {
              d: 'M 0 0 L 1440 0 L 1440 0 Q 1080 0 720 0 T 0 0 Z',
            },
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '>-0.05'
        )
        .to(
          rootRef.current,
          {
            autoAlpha: 0,
            duration: 0.2,
          },
          '-=0.15'
        )
    },
    { scope: rootRef }
  )

  if (done) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-auto flex flex-col justify-between overflow-hidden"
    >
      {/* Full-screen liquid wave curtain */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          ref={wavePathRef}
          fill="#060D13"
          d="M 0 0 L 1440 0 L 1440 900 Q 1080 900 720 900 T 0 900 Z"
        />
      </svg>

      {/* Architectural hairline overlay inside preloader */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 md:px-14 md:py-12"
      >
        <div className="flex items-center justify-between border-b border-[rgba(226,232,240,0.12)] pb-5 font-mono text-[10px] tracking-[0.22em] text-[#7A8B99] uppercase">
          <span>VM — 014 / SEA TRIALS</span>
          <span className="tabular-nums">43°44&apos;N · 07°25&apos;E</span>
        </div>

        <div className="my-auto flex flex-col items-center text-center">
          <div className="mb-5 font-mono text-[10px] tracking-[0.38em] text-[#C59B6D] uppercase">
            Commissioned Vessel Dossier
          </div>
          <h1 className="font-display text-4xl font-medium tracking-[0.28em] text-[#F8FAFC] sm:text-6xl md:text-7xl">
            VALLIS
          </h1>
          <p className="mt-3 font-editorial text-xl italic tracking-[0.06em] text-[#7A8B99] md:text-2xl">
            Maritime Engineering &amp; Ocean Sanctuary
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-end justify-between font-mono text-[11px] tracking-[0.22em] text-[#7A8B99]">
            <span>CALIBRATING HULL TELEMETRY</span>
            <span className="tabular-nums text-[#F8FAFC]">
              <span ref={counterRef}>000</span>
              <span className="text-[#C59B6D]">%</span>
            </span>
          </div>
          <div className="relative h-px w-full overflow-hidden bg-[rgba(226,232,240,0.12)]">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#C59B6D]"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
