import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { EXPEDITION_ROUTES } from '../data/vessels'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface VoyagesFooterProps {
  onOpenInquiry: () => void
  onNavigate: (id: string) => void
}

export function VoyagesFooter({ onOpenInquiry, onNavigate }: VoyagesFooterProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.voyage-row', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="voyages"
      ref={sectionRef}
      className="relative w-full bg-[#060D13] text-[#F8FAFC] lg:pr-[68px]"
    >
      {/* Horizon Atmospheric Banner */}
      <div className="relative h-[46vh] min-h-[340px] w-full overflow-hidden border-b border-[rgba(226,232,240,0.12)]">
        <img
          src="/images/ocean-horizon.jpg"
          alt="Serene deep ocean horizon"
          className="h-full w-full object-cover object-center grade-abyss"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060D13] via-[#060D13]/45 to-[#060D13]/75"
        />
        <div className="absolute inset-0 mx-auto flex max-w-[1680px] flex-col justify-end px-5 pb-12 md:px-10 md:pb-16">
          <div className="mb-3 flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-[#C59B6D] uppercase">
            <span>06</span>
            <span>/</span>
            <span>Global Expedition Log</span>
          </div>
          <h2 className="max-w-4xl font-display text-[clamp(1.9rem,4.5vw,4rem)] font-medium leading-[1.04] tracking-[0.04em] uppercase">
            Engineered Beyond{' '}
            <span className="font-editorial font-normal italic tracking-[0.02em] text-[#C59B6D] normal-case">
              Charted Limits
            </span>
          </h2>
        </div>
      </div>

      {/* Expedition Route Ledger */}
      <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-10 md:py-28">
        <div className="divide-y divide-[rgba(226,232,240,0.12)] border-t border-b border-[rgba(226,232,240,0.12)]">
          {EXPEDITION_ROUTES.map((route) => (
            <div
              key={route.code}
              className="voyage-row grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10"
            >
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#C59B6D] md:col-span-2">
                {route.code}
              </div>
              <div className="md:col-span-4">
                <div className="font-display text-lg font-medium tracking-[0.05em] uppercase md:text-xl">
                  {route.title}
                </div>
                <div className="mt-1 font-editorial text-lg italic text-[#7A8B99]">
                  {route.note}
                </div>
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] text-[#F8FAFC]/85 tabular-nums md:col-span-3">
                <div>{route.coordinates}</div>
                <div className="mt-1 text-[#7A8B99]">{route.region}</div>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#7A8B99] tabular-nums md:col-span-3 md:justify-end md:gap-8">
                <div>
                  <div className="text-[#F8FAFC]">{route.distance}</div>
                  <div className="mt-1 text-[9px] text-[#C59B6D]">
                    DEPTH {route.depth}
                  </div>
                </div>
                <div className="text-right text-[9px] uppercase">
                  {route.season}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Private Shipyard Commission Callout */}
        <div className="mt-24 grid grid-cols-1 items-end gap-12 border-t border-[rgba(226,232,240,0.12)] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="font-mono text-[10px] tracking-[0.26em] text-[#C59B6D] uppercase">
              Build Slots · 2029 — 2031
            </div>
            <h3 className="mt-4 font-display text-[clamp(2rem,5vw,4.4rem)] font-medium leading-[0.98] tracking-[0.04em] uppercase">
              Initiate a{' '}
              <span className="font-editorial font-normal italic tracking-[0.02em] text-[#C59B6D] normal-case">
                Private Briefing
              </span>
            </h3>
            <p className="mt-5 max-w-xl font-editorial text-xl italic text-[#7A8B99]">
              Direct naval architect consultations are held strictly by
              appointment in Monaco, Bremen, or Zurich.
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <MagneticButton
              onClick={onOpenInquiry}
              cursorLabel="BRIEF"
              className="group inline-flex w-full items-center justify-between gap-6 border border-[#C59B6D] bg-[#C59B6D]/10 px-8 py-5 font-mono text-[10px] tracking-[0.24em] text-[#F8FAFC] uppercase transition-colors hover:bg-[#C59B6D] hover:text-[#060D13] lg:w-auto"
            >
              <span>Request Shipyard Dossier</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Minimal Swiss Architectural Footer */}
      <footer className="border-t border-[rgba(226,232,240,0.12)] bg-[#060D13] pb-14 lg:pb-0">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 divide-y divide-[rgba(226,232,240,0.12)] px-5 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-10">
          <div className="py-8 md:pr-6">
            <div className="font-display text-sm font-semibold tracking-[0.28em] uppercase">
              Vallis Maritime
            </div>
            <div className="mt-2 font-mono text-[9px] tracking-[0.18em] text-[#7A8B99] uppercase">
              Bespoke Explorer Yachts
            </div>
          </div>

          <div className="py-8 md:px-6 font-mono text-[9px] leading-[2] tracking-[0.18em] text-[#7A8B99] uppercase">
            <div className="text-[#F8FAFC]">Monaco Office</div>
            <div>Quai Antoine 1er, MC 98000</div>
            <div className="text-[#C59B6D] tabular-nums">43°44&apos;N 07°25&apos;E</div>
          </div>

          <div className="py-8 md:px-6 font-mono text-[9px] leading-[2] tracking-[0.18em] text-[#7A8B99] uppercase">
            <div className="text-[#F8FAFC]">Navigation</div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {['manifesto', 'fleet', 'blueprint', 'atelier'].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  data-cursor="GO"
                  className="hover:text-[#C59B6D]"
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div className="py-8 md:pl-6 font-mono text-[9px] leading-[2] tracking-[0.18em] text-[#7A8B99] uppercase md:text-right">
            <div>© 2026 Vallis Maritime S.A.</div>
            <div>All Hulls Lloyds PC-Class Certified</div>
          </div>
        </div>
      </footer>
    </section>
  )
}
