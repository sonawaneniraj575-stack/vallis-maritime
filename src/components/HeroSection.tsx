import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  ready: boolean
  onExploreBlueprint: () => void
  onOpenAtelier: () => void
}

export function HeroSection({
  ready,
  onExploreBlueprint,
  onOpenAtelier,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Subtle scroll-linked parallax depth on hero vessel
      gsap.to(imageRef.current, {
        yPercent: 12,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to(titleRef.current, {
        yPercent: -16,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: sectionRef }
  )

  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        imageWrapRef.current,
        { scale: 1.06 },
        { scale: 1, duration: 1.6, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-reveal',
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, stagger: 0.09 },
          '-=1.2'
        )
        .fromTo(
          metaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.55'
        )
    },
    { scope: sectionRef, dependencies: [ready] }
  )

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#060D13] pt-20 lg:pr-[68px]"
    >
      {/* Full-bleed Vessel Plate with Abyssal Atmospheric Grading */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 overflow-hidden"
        data-cursor="VESSEL"
      >
        <img
          ref={imageRef}
          src="/images/hero-vessel.jpg"
          alt="M/Y VALLIS 95 bespoke steel-hulled explorer superyacht at calm anchorage"
          className="h-full w-full scale-[1.03] object-cover object-center grade-abyss"
        />
        {/* Layered Abyssal Navy architectural vignettes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#060D13]/85 via-[#060D13]/32 to-[#060D13]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060D13]/80 via-[#060D13]/25 to-[#060D13]/65"
        />
        <div aria-hidden="true" className="grain-overlay absolute inset-0" />
      </div>

      {/* Subtle architectural Swiss grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1680px] lg:pr-[68px]"
      >
        <div className="grid h-full grid-cols-4 px-5 md:px-10">
          <div className="border-r border-[rgba(226,232,240,0.06)]" />
          <div className="border-r border-[rgba(226,232,240,0.06)]" />
          <div className="border-r border-[rgba(226,232,240,0.06)]" />
          <div />
        </div>
      </div>

      {/* Top Editorial Datum */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 pt-6 md:px-10 md:pt-10">
        <div className="hero-reveal flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-[#C59B6D] uppercase">
          <span className="h-px w-8 bg-[#C59B6D]" />
          <span>Hull VM — 014 · Custom Commission</span>
        </div>
        <div className="hero-reveal hidden items-center gap-6 font-mono text-[10px] tracking-[0.22em] text-[#7A8B99] uppercase sm:flex tabular-nums">
          <span>Monaco · Port Hercule</span>
          <span className="h-3 w-px bg-[rgba(226,232,240,0.18)]" />
          <span className="text-[#F8FAFC]">43°44&apos;N 07°25&apos;E</span>
        </div>
      </div>

      {/* Monumental Centerpiece Title */}
      <div
        ref={titleRef}
        className="relative z-10 mx-auto my-auto flex w-full max-w-[1680px] flex-col px-5 py-16 md:px-10 md:py-24"
      >
        <p className="hero-reveal mb-5 max-w-md font-editorial text-xl italic leading-snug text-[#F8FAFC]/85 sm:text-2xl md:text-[26px]">
          Forged in ice-class steel for the world&apos;s last silent latitudes.
        </p>

        <h1 className="hero-reveal font-display text-[clamp(3.1rem,11.2vw,9.4rem)] font-medium leading-[0.88] tracking-[0.06em] text-[#F8FAFC] uppercase">
          VALLIS
          <span className="block tracking-[0.14em] text-[#F8FAFC]/95">
            <span className="font-editorial text-[0.76em] font-light italic tracking-[0.02em] text-[#C59B6D]">
              95
            </span>
            <span className="ml-2 text-[0.42em] font-normal tracking-[0.24em] text-[#7A8B99] align-top">
              METRES
            </span>
          </span>
        </h1>

        <div className="hero-reveal mt-10 flex flex-wrap items-center gap-5 md:mt-12">
          <MagneticButton
            onClick={onExploreBlueprint}
            cursorLabel="X-RAY"
            className="group inline-flex items-center gap-4 border border-[#C59B6D] bg-[#C59B6D]/12 px-7 py-4 font-mono text-[10px] tracking-[0.24em] text-[#F8FAFC] uppercase backdrop-blur-sm transition-colors duration-300 hover:bg-[#C59B6D] hover:text-[#060D13]"
          >
            <span>Explore Deck Blueprint</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            onClick={onOpenAtelier}
            cursorLabel="ATELIER"
            className="group inline-flex items-center gap-3 border border-[rgba(226,232,240,0.22)] bg-[#060D13]/45 px-7 py-4 font-mono text-[10px] tracking-[0.24em] text-[#F8FAFC] uppercase backdrop-blur-sm transition-colors duration-300 hover:border-[#F8FAFC]"
          >
            <span>Material Atelier</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C59B6D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Bottom Hull Specification Ledger */}
      <div
        ref={metaRef}
        className="relative z-10 w-full border-t border-[rgba(226,232,240,0.12)] bg-[#060D13]/68 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-[1680px] grid-cols-2 divide-x divide-[rgba(226,232,240,0.12)] md:grid-cols-4">
          {[
            { label: 'Length Overall', value: '95.0 M', sub: 'LOA / WATERLINE 92.4 M' },
            { label: 'Gross Tonnage', value: '3,180 GT', sub: 'DISPLACEMENT 2,940 T' },
            { label: 'Autonomous Range', value: '7,500 NM', sub: 'AT 12.0 KT ECONOMICAL' },
            { label: 'Ice Class', value: 'PC — 6', sub: 'SILENT HYBRID PROP.' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-5 md:px-10 md:py-6"
            >
              <div className="font-mono text-[9px] tracking-[0.22em] text-[#7A8B99] uppercase">
                {stat.label}
              </div>
              <div className="mt-1.5 font-display text-lg font-medium tracking-[0.08em] text-[#F8FAFC] tabular-nums sm:text-xl md:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 hidden font-mono text-[9px] tracking-[0.14em] text-[#C59B6D]/85 uppercase sm:block">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
