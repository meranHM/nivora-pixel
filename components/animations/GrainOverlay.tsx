"use client"

interface GrainOverlayProps {
  animate?: boolean // false for Phase 2 (static), true for Phase 3 (animated)
  opacity?: number
}

export function GrainOverlay({ animate = false, opacity = 0.03 }: GrainOverlayProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none mix-blend-overlay ${
        animate ? "animate-grain" : ""
      }`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        opacity,
        zIndex: 2
      }}
    />
  )
}
