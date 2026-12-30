import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'framer-motion'
import { LiquidPreloader } from './components/LiquidPreloader'
import { Header } from './components/Header'
import { TelemetryHUD } from './components/TelemetryHUD'
import { CompassCursor } from './components/CompassCursor'
import { HeroSection } from './components/HeroSection'
import { ManifestoSection } from './components/ManifestoSection'
import { FleetSection } from './components/FleetSection'
import { DeckBlueprint } from './components/DeckBlueprint'
import { AtelierSection } from './components/AtelierSection'
import { VoyagesFooter } from './components/VoyagesFooter'
import { DeckInspector, type InspectorMode } from './components/DeckInspector'
import type { MaterialId, VesselRecord } from './data/vessels'

gsap.registerPlugin(ScrollTrigger)

const SECTION_IDS = [
  'hero',
  'manifesto',
  'fleet',
  'blueprint',
  'atelier',
  'voyages',
]

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  // Glassmorphic Deck Inspector drawer state
  const [inspectorOpen, setInspectorOpen] = useState(false)
  const [inspectorMode, setInspectorMode] = useState<InspectorMode>('materials')
  const [activeMaterial, setActiveMaterial] = useState<MaterialId>('teak')
  const [inspectorContext, setInspectorContext] = useState<string | undefined>()
  const [inspectedVessel, setInspectedVessel] = useState<VesselRecord | null>(null)

  // Weighted Lenis smooth scroll synced strictly with GSAP ticker
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause background smooth scroll when inspector drawer is open
  useEffect(() => {
    if (!lenisRef.current) return
    if (inspectorOpen) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [inspectorOpen])

  // Track active section cleanly via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.35 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const openMaterialInspector = useCallback(
    (materialId: MaterialId, contextLabel?: string) => {
      setInspectedVessel(null)
      setActiveMaterial(materialId)
      setInspectorContext(contextLabel)
      setInspectorMode('materials')
      setInspectorOpen(true)
    },
    []
  )

  const openVesselInspector = useCallback((vessel: VesselRecord) => {
    setInspectedVessel(vessel)
    setActiveMaterial(vessel.defaultMaterial)
    setInspectorContext(`${vessel.hullNumber} · ${vessel.name}`)
    setInspectorMode('materials')
    setInspectorOpen(true)
  }, [])

  const openInquiryDrawer = useCallback(() => {
    setInspectorContext('Confidential Commission Desk')
    setInspectorMode('inquiry')
    setInspectorOpen(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#060D13] text-[#F8FAFC]">
        {/* 1. Liquid Clip-Path Preloader & Ocean Curtain Wipe */}
        <LiquidPreloader onComplete={() => setPreloaderDone(true)} />

        {/* 2. Custom Rotating Nautical Degree Ring Cursor */}
        <CompassCursor />

        {/* 3. Fixed Architectural Header */}
        <Header
          activeSection={activeSection}
          onNavigate={scrollToSection}
          onOpenInquiry={openInquiryDrawer}
        />

        {/* 4. Scroll-Scrubbed Nautical Telemetry HUD */}
        <TelemetryHUD
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        {/* 5. Main Editorial Canvas */}
        <main>
          <HeroSection
            ready={preloaderDone}
            onExploreBlueprint={() => scrollToSection('blueprint')}
            onOpenAtelier={() => openMaterialInspector('teak', 'Material Atelier')}
          />

          <ManifestoSection />

          <FleetSection onInspectVessel={openVesselInspector} />

          <DeckBlueprint
            onInspectDeck={(materialId, deckLabel) =>
              openMaterialInspector(materialId, `Deck Blueprint · ${deckLabel}`)
            }
          />

          <AtelierSection
            onOpenInspector={(materialId) =>
              openMaterialInspector(materialId, 'Material Atelier Dossier')
            }
          />

          <VoyagesFooter
            onOpenInquiry={openInquiryDrawer}
            onNavigate={scrollToSection}
          />
        </main>

        {/* 6. Glassmorphic Deck Inspector Slide-Over */}
        <DeckInspector
          open={inspectorOpen}
          mode={inspectorMode}
          activeMaterial={activeMaterial}
          contextLabel={inspectorContext}
          vessel={inspectedVessel}
          onChangeMode={setInspectorMode}
          onChangeMaterial={setActiveMaterial}
          onClose={() => setInspectorOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
