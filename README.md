# VALLIS MARITIME

Ultra-luxury bespoke 90m+ explorer superyacht and ocean expedition flagship website, crafted with Swiss editorial grid discipline and weighted maritime motion choreography.

## Design & Architecture

- **Color System**: Deep Abyssal Navy (`#060D13`), Storm Slate (`#0E1A24`), Chalk Sea Salt (`#F2F4F3`), Crisp Porcelain (`#F8FAFC`), Titanium Mist (`#7A8B99`), and Burnished Teak & Bronze (`#C59B6D`).
- **Typography**: `Syne` (display vessel names), `Cormorant Garamond` (italic editorial storytelling), and `JetBrains Mono` (coordinates, depth sounder, hull telemetry).
- **Motion Choreography**:
  - **Liquid Clip-Path Preloader**: SVG wave curtain lift revealing the hero vessel.
  - **Weighted Smooth Scroll**: `Lenis` (`lerp: 0.065`) synced with `gsap.ticker` and `ScrollTrigger.update`, wrapped inside `useGSAP()` for clean React Strict Mode behavior.
  - **Scroll-Scrubbed Nautical Telemetry HUD**: Fixed edge rail interpolating coordinates, depth soundings, and section index.
  - **Interactive Multi-Deck X-Ray Blueprint**: Pinned `250vh` custom SVG side-profile schematic of M/Y VALLIS 95 with a bow-to-stern burnished bronze scan-line highlighting the Owner's Penthouse, Helideck & Bridge, Submersible Hangar, and Beach Club & Spa.
  - **Rotating Compass Cursor & Glassmorphic Deck Inspector**: Fine-pointer degree ring cursor and Framer Motion slide-over specification sheet covering **Burmese Teak**, **Honed Calacatta**, and **Brushed Bronze** palettes plus a Private Briefing inquiry desk.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP + `@gsap/react` (`ScrollTrigger`)
- Lenis smooth scroll
- Framer Motion
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Photography Attribution

Curated high-resolution maritime and architectural photography stored locally in `public/images/` from Unsplash.
