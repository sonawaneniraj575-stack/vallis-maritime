import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

interface HeaderProps {
  activeSection: string
  onNavigate: (id: string) => void
  onOpenInquiry: () => void
}

const NAV_ITEMS = [
  { id: 'manifesto', label: 'Ethos' },
  { id: 'fleet', label: 'Vessels' },
  { id: 'blueprint', label: 'Blueprint' },
  { id: 'atelier', label: 'Atelier' },
]

export function Header({ activeSection, onNavigate, onOpenInquiry }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const isLightSection = activeSection === 'manifesto'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? isLightSection
            ? 'border-b border-[rgba(6,13,19,0.12)] bg-[#F2F4F3]/90 backdrop-blur-md text-[#060D13]'
            : 'border-b border-[rgba(226,232,240,0.12)] bg-[#060D13]/82 backdrop-blur-md text-[#F8FAFC]'
          : 'border-b border-[rgba(226,232,240,0.08)] bg-transparent text-[#F8FAFC]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 md:h-[72px] md:px-10 lg:pr-24">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('hero')}
          data-cursor="NAV"
          className="group flex items-center gap-3.5 text-left"
        >
          <span
            className={`relative flex h-6 w-6 items-center justify-center border transition-colors ${
              isLightSection && scrolled
                ? 'border-[#060D13]/25'
                : 'border-[rgba(226,232,240,0.28)]'
            }`}
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
              <path d="M3 4L8 12.5L13 4" stroke="#C59B6D" strokeWidth="1.25" />
              <line
                x1="8"
                y1="2.5"
                x2="8"
                y2="12.5"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeOpacity="0.55"
              />
            </svg>
          </span>
          <span className="font-display text-[12px] font-semibold tracking-[0.28em] uppercase sm:text-[13px]">
            Vallis Maritime
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex lg:gap-11"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                data-cursor="GO"
                className={`relative py-1 font-mono text-[10px] tracking-[0.22em] uppercase transition-colors ${
                  active
                    ? 'text-[#C59B6D]'
                    : isLightSection && scrolled
                      ? 'text-[#060D13]/70 hover:text-[#060D13]'
                      : 'text-[#7A8B99] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#C59B6D] transition-transform duration-300 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            )
          })}
        </nav>

        {/* Right Magnetic Briefing CTA */}
        <div className="flex items-center gap-4">
          <MagneticButton
            onClick={onOpenInquiry}
            cursorLabel="INQUIRE"
            className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors sm:px-5 sm:py-2.5 ${
              isLightSection && scrolled
                ? 'border-[#060D13]/25 text-[#060D13] hover:border-[#C59B6D] hover:text-[#C59B6D]'
                : 'border-[rgba(226,232,240,0.22)] text-[#F8FAFC] hover:border-[#C59B6D] hover:text-[#C59B6D]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C59B6D] telemetry-pulse" />
            <span className="hidden sm:inline">Private Briefing</span>
            <span className="sm:hidden">Briefing</span>
            <ArrowUpRight className="h-3 w-3 opacity-80" />
          </MagneticButton>
        </div>
      </div>
    </header>
  )
}
