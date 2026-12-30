import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const METRICS = [
  { code: '01', value: '95M+', label: 'Custom Hull Lengths', detail: 'Monolithic steel & aluminum superstructure' },
  { code: '02', value: '18.4', unit: 'KT', label: 'Maximum Speed', detail: 'CFD-refined plumb bow displacement hull' },
  { code: '03', value: '42', unit: 'dB', label: 'Owner Suite Acoustic Floor', detail: 'Floating elastomer-isolated cabin bulkheads' },
  { code: '04', value: '14,000', unit: 'H', label: 'Hand-Finished Joinery', detail: 'Dedicated Dutch & Italian shipwright craft' },
]

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      gsap.from('.manifesto-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })

      gsap.to(photoRef.current, {
        scale: 1.08,
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: photoRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full bg-[#F2F4F3] text-[#060D13] lg:pr-[68px]"
    >
      <div className="mx-auto max-w-[1680px] border-b border-[rgba(6,13,19,0.12)] px-5 py-24 md:px-10 md:py-36">
        {/* Top Index Header */}
        <div className="manifesto-reveal mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(6,13,19,0.12)] pb-6 font-mono text-[10px] tracking-[0.24em] text-[#060D13]/60 uppercase">
          <div className="flex items-center gap-3">
            <span className="text-[#9E7B4F]">02</span>
            <span>/</span>
            <span>Architectural Ethos</span>
          </div>
          <span className="tabular-nums">Bremen · Monaco · Zurich</span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2 className="manifesto-reveal font-display text-[clamp(2rem,4.4vw,4.1rem)] font-medium leading-[1.03] tracking-[0.02em] text-[#060D13]">
                Silence is the rarest
                <span className="block font-editorial text-[1.12em] font-normal italic tracking-[0.01em] text-[#9E7B4F]">
                  architectural material
                </span>
                at sea.
              </h2>

              <p className="manifesto-reveal mt-10 max-w-2xl font-editorial text-xl leading-[1.55] text-[#060D13]/80 md:text-[26px]">
                Every Vallis vessel is conceived not as a floating residence,
                but as a precision maritime instrument — shaped by naval
                architects, acoustic engineers, and master joiners to cross
                hostile latitudes without disturbing the stillness within.
              </p>

              <p className="manifesto-reveal mt-6 max-w-xl font-mono text-[11px] leading-[1.85] tracking-[0.04em] text-[#060D13]/65">
                We accept at most two hull commissions per thirty-six month
                cycle. Each vessel is engineered from raw Lloyds-certified steel
                plates, tuned to the owner&apos;s cruising waters, and finished in
                living materials that gather dignity with salt and time.
              </p>
            </div>

            {/* Swiss Hairline Metric Ledger */}
            <div className="manifesto-reveal mt-16 grid grid-cols-1 divide-y divide-[rgba(6,13,19,0.12)] border-t border-b border-[rgba(6,13,19,0.12)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="divide-y divide-[rgba(6,13,19,0.12)]">
                {METRICS.slice(0, 2).map((m) => (
                  <div key={m.code} className="py-7 sm:pr-8">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[9px] tracking-[0.22em] text-[#9E7B4F]">
                        {m.code}
                      </span>
                      <span className="font-display text-3xl font-medium tracking-[0.04em] text-[#060D13] tabular-nums md:text-4xl">
                        {m.value}
                        {m.unit && (
                          <span className="ml-1 font-mono text-xs tracking-[0.14em] text-[#060D13]/55">
                            {m.unit}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-[10px] tracking-[0.18em] text-[#060D13] uppercase">
                      {m.label}
                    </div>
                    <div className="mt-1 font-editorial text-base italic text-[#060D13]/65">
                      {m.detail}
                    </div>
                  </div>
                ))}
              </div>
              <div className="divide-y divide-[rgba(6,13,19,0.12)]">
                {METRICS.slice(2, 4).map((m) => (
                  <div key={m.code} className="py-7 sm:pl-8">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[9px] tracking-[0.22em] text-[#9E7B4F]">
                        {m.code}
                      </span>
                      <span className="font-display text-3xl font-medium tracking-[0.04em] text-[#060D13] tabular-nums md:text-4xl">
                        {m.value}
                        {m.unit && (
                          <span className="ml-1 font-mono text-xs tracking-[0.14em] text-[#060D13]/55">
                            {m.unit}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-[10px] tracking-[0.18em] text-[#060D13] uppercase">
                      {m.label}
                    </div>
                    <div className="mt-1 font-editorial text-base italic text-[#060D13]/65">
                      {m.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Aerial Study Plate */}
          <div className="manifesto-reveal flex flex-col justify-between lg:col-span-5">
            <figure
              className="group relative flex-1 overflow-hidden border border-[rgba(6,13,19,0.12)] bg-[#060D13]"
              data-cursor="AERIAL"
            >
              <div className="relative h-[460px] w-full overflow-hidden lg:h-full lg:min-h-[600px]">
                <img
                  ref={photoRef}
                  src="/images/fleet-aerial.jpg"
                  alt="Overhead aerial study of a white superyacht aligned in deep navy ocean water"
                  className="h-full w-full scale-105 object-cover object-center transition-transform duration-1000"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border-[12px] border-transparent ring-1 ring-inset ring-[rgba(248,250,252,0.16)]"
                />
                {/* Crosshair datum lines */}
                <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[rgba(248,250,252,0.14)]" />
                <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[rgba(248,250,252,0.14)]" />
              </div>

              <figcaption className="flex items-center justify-between border-t border-[rgba(226,232,240,0.14)] bg-[#060D13] px-5 py-3.5 font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase">
                <span>Fig. 02 — Overhead Hull Alignment</span>
                <span className="text-[#C59B6D] tabular-nums">BEAM 14.8 M</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
