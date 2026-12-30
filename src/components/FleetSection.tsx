import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { VESSELS, type VesselRecord } from '../data/vessels'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface FleetSectionProps {
  onInspectVessel: (vessel: VesselRecord) => void
}

export function FleetSection({ onInspectVessel }: FleetSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.fleet-card', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative w-full bg-[#0E1A24] text-[#F8FAFC] lg:pr-[68px]"
    >
      <div className="mx-auto max-w-[1680px] border-b border-[rgba(226,232,240,0.12)] px-5 py-24 md:px-10 md:py-32">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[rgba(226,232,240,0.12)] pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] text-[#C59B6D] uppercase">
              <span>03</span>
              <span>/</span>
              <span>Commissioned Fleet</span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.6vw,4.2rem)] font-medium leading-[0.98] tracking-[0.04em] uppercase">
              Vessels in
              <span className="ml-3 font-editorial font-normal italic tracking-[0.02em] text-[#C59B6D] normal-case">
                Active Sea Trial
              </span>
            </h2>
          </div>

          <p className="max-w-md font-mono text-[10px] leading-[1.9] tracking-[0.12em] text-[#7A8B99] uppercase">
            Each hull is built to a singular owner brief with zero shared
            superstructure tooling. Select any vessel to inspect interior
            material palettes and naval specification sheets.
          </p>
        </div>

        {/* Strict 1px Hairline Vessel Rows */}
        <div className="divide-y divide-[rgba(226,232,240,0.12)] border-b border-[rgba(226,232,240,0.12)]">
          {VESSELS.map((vessel, idx) => (
            <article
              key={vessel.id}
              className="fleet-card group grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              {/* Image Frame */}
              <div
                onClick={() => onInspectVessel(vessel)}
                data-cursor="INSPECT"
                className={`relative overflow-hidden border border-[rgba(226,232,240,0.12)] bg-[#060D13] lg:col-span-7 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={vessel.image}
                    alt={`${vessel.name} — ${vessel.classLabel}`}
                    className="h-full w-full object-cover object-center grade-slate transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[rgba(226,232,240,0.12)] bg-[#060D13]/90 px-4 py-3 font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] uppercase">
                  <span>{vessel.hullNumber} · {vessel.location}</span>
                  <span className="text-[#C59B6D] tabular-nums">{vessel.coordinates}</span>
                </div>
              </div>

              {/* Technical Dossier Column */}
              <div
                className={`flex flex-col justify-between lg:col-span-5 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#7A8B99] uppercase">
                    <span className="text-[#C59B6D]">{vessel.classLabel}</span>
                    <span className="tabular-nums">DELIVERY {vessel.year}</span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-medium tracking-[0.06em] text-[#F8FAFC] md:text-4xl">
                    {vessel.name}
                  </h3>

                  <p className="mt-5 font-editorial text-xl italic leading-relaxed text-[#F8FAFC]/78">
                    {vessel.editorialNote}
                  </p>

                  {/* Spec Matrix */}
                  <div className="mt-8 grid grid-cols-3 border-t border-b border-[rgba(226,232,240,0.12)] divide-x divide-[rgba(226,232,240,0.12)]">
                    <div className="py-4 pr-3">
                      <div className="font-mono text-[8px] tracking-[0.2em] text-[#7A8B99] uppercase">
                        LOA
                      </div>
                      <div className="mt-1 font-mono text-xs text-[#F8FAFC] tabular-nums">
                        {vessel.loa}
                      </div>
                    </div>
                    <div className="px-3 py-4">
                      <div className="font-mono text-[8px] tracking-[0.2em] text-[#7A8B99] uppercase">
                        Range
                      </div>
                      <div className="mt-1 font-mono text-xs text-[#F8FAFC] tabular-nums">
                        {vessel.range}
                      </div>
                    </div>
                    <div className="py-4 pl-3">
                      <div className="font-mono text-[8px] tracking-[0.2em] text-[#7A8B99] uppercase">
                        Ice Class
                      </div>
                      <div className="mt-1 font-mono text-xs text-[#C59B6D] tabular-nums">
                        {vessel.iceClass}
                      </div>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-6 space-y-2">
                    {vessel.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 font-mono text-[10px] tracking-[0.08em] text-[#7A8B99]"
                      >
                        <span className="h-px w-3 bg-[#C59B6D]/70" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex items-center justify-between pt-4">
                  <MagneticButton
                    onClick={() => onInspectVessel(vessel)}
                    cursorLabel="SPEC"
                    className="group/btn inline-flex items-center gap-3 border border-[rgba(226,232,240,0.24)] px-6 py-3.5 font-mono text-[10px] tracking-[0.22em] text-[#F8FAFC] uppercase transition-colors hover:border-[#C59B6D] hover:bg-[#C59B6D] hover:text-[#060D13]"
                  >
                    <span>Open Spec Sheet</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </MagneticButton>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A8B99] tabular-nums uppercase">
                    {vessel.guests}G / {vessel.crew}C
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
