import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'

interface MagneticButtonProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  cursorLabel?: string
  type?: 'button' | 'submit' | 'reset'
  strength?: number
}

export function MagneticButton({
  children,
  onClick,
  className = '',
  cursorLabel = 'SELECT',
  type = 'button',
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength
    gsap.to(el, {
      x,
      y,
      duration: 0.35,
      ease: 'power3.out',
    })
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.5)',
    })
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor={cursorLabel}
      className={className}
    >
      {children}
    </button>
  )
}
