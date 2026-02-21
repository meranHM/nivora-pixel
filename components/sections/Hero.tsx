// ──────────────────────────────────────────────────────────
// HeroScene — The opening scene of the cinematic experience
// ──────────────────────────────────────────────────────────
//
// This is the first thing users see. It plays a GSAP entrance
// timeline on mount (logo frame draw → N fade → text reveal →
// tagline blur-in → scroll indicator), then stays visible
// until the user scrolls.
//
// Scene configuration:
//   - pinDuration: "100%" (1x viewport of scroll while pinned)
//   - entryDuration: 0 (no scroll-driven entry — it's the first scene,
//     the GSAP timeline handles the entrance on page load)
//   - exitDuration: 0.2 (20% of scroll devoted to fading out)
//
// Exit transition (Hero → Projects):
//   As the user scrolls through the last 20% of this scene:
//   - Logo scales down from 1 → 0.85 and fades to 0
//   - Tagline fades out 2x faster (gone by halfway through exit)
//   - Background gradient subtly zooms in (1 → 1.05 scale)
//   - Everything uses transform + opacity only (GPU-composited)
// ──────────────────────────────────────────────────────────

"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ParticleCanvas } from "@/components/animations/ParticleCanvas"
import { GrainOverlay } from "@/components/animations/GrainOverlay"
import { Scene } from "@/components/animations/ScrollAnimation"
import { easings } from "@/lib/gsap-config"

export function HeroScene() {
  // Ref for GSAP context — scopes GSAP animations to this container
  // so class-based selectors like ".logo-frame" only match within here
  const contentRef = useRef<HTMLDivElement>(null)

  // ── Entrance Animation ──
  // This GSAP timeline plays ONCE on page load (not scroll-driven).
  // It creates the cinematic logo reveal sequence.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // Step 1: Draw the neon frame border (SVG stroke animation)
      // strokeDashoffset goes from 1000 → 0, revealing the rectangle
      tl.from(".logo-frame rect", {
        strokeDasharray: 1000,
        strokeDashoffset: 1000,
        duration: 1.8,
        ease: easings.entrance
      })

        // Step 2: Fade in the "N" letter with a subtle scale
        // Starts 0.6s before the frame animation finishes (overlap)
        .from(
          ".logo-n",
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.6,
            ease: easings.smooth
          },
          "-=0.6" // Negative offset = start before previous ends
        )

        // Step 3: Reveal "ivoraPixel" with letter-spacing animation
        // Letters start spread apart (0.5em) and compress to normal
        .from(
          ".logo-text",
          {
            letterSpacing: "0.5em",
            opacity: 0,
            duration: 0.8,
            ease: easings.smooth
          },
          "-=0.3"
        )

        // Step 4: Fade in tagline with blur dissolve effect
        .from(
          ".tagline",
          {
            y: 20,
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.5,
            ease: easings.smooth
          },
          "-=0.2"
        )

        // Step 5: Fade in the scroll indicator arrow
        .from(
          ".scroll-indicator",
          {
            y: -10,
            opacity: 0,
            duration: 0.4,
            ease: easings.smooth
          },
          "-=0.1"
        )
    }, contentRef) // Scope: only query elements inside contentRef

    // Cleanup: revert all GSAP changes when component unmounts
    return () => ctx.revert()
  }, [])

  return (
    <Scene
      id="hero"
      pinDuration="100%" // 1x viewport height of scroll while pinned
      entryDuration={0} // No scroll-driven entry (first scene)
      exitDuration={0.2} // Last 20% of scroll = exit fade
      bgClass="bg-navy-950"
    >
      {({ exitProgress, phase }) => (
        // The content div is scoped for GSAP's class-based selectors
        <div ref={contentRef} className="relative h-full w-full flex items-center justify-center">
          {/* ── Background gradient ──
              Subtly zooms in during exit to create depth as we
              transition to the projects scene */}
          <div
            className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent opacity-50"
            style={{
              transform: `scale(${1 + exitProgress * 0.05})` // 1 → 1.05 during exit
            }}
          />

          {/* ── Particle system ──
              Floating cyan particles with glow effect.
              Stays at full opacity — creates visual continuity. */}
          <ParticleCanvas animate={true} particleCount={40} speed={0.15} />

          {/* ── Film grain overlay ──
              Subtle noise texture for cinematic feel */}
          <GrainOverlay animate={true} opacity={0.03} />

          {/* ── Main content ──
              Logo, tagline, and scroll indicator.
              All fade out + scale down during exit phase. */}
          <div
            className="relative z-10 flex flex-col items-center justify-center gap-8 px-4"
            style={{
              // During exit: fade from 1 → 0 and scale from 1 → 0.85
              opacity: 1 - exitProgress,
              transform: `scale(${1 - exitProgress * 0.15})`
            }}
          >
            {/* Logo frame with SVG neon border */}
            <div className="relative">
              <svg
                width="400"
                height="120"
                viewBox="0 0 400 120"
                className="logo-frame drop-shadow-glow-cyan"
              >
                {/* Neon rectangle — animated by GSAP entrance timeline */}
                <rect
                  x="10"
                  y="10"
                  width="380"
                  height="100"
                  fill="none"
                  stroke="hsl(180, 90%, 50%)"
                  strokeWidth="2"
                  rx="4"
                />
              </svg>

              {/* Logo text overlaid on the SVG frame */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex items-center gap-3">
                  {/* "N" letter — fades in after frame draws (GSAP step 2) */}
                  <span className="logo-n text-6xl font-bold text-cyan-400 tracking-wider text-glow-cyan">
                    N
                  </span>
                  {/* "ivoraPixel" — letter-spacing animation (GSAP step 3) */}
                  <span className="logo-text text-4xl font-bold text-white tracking-widest">
                    ivoraPixel
                  </span>
                </div>
              </div>
            </div>

            {/* Tagline — fades out FASTER than the logo during exit.
                Using Math.min(exitProgress * 2, 1) makes it fully gone
                by the halfway point of the exit phase. */}
            <p
              className="tagline text-lg text-gray-400 tracking-wide text-center max-w-md"
              style={{
                opacity: 1 - Math.min(exitProgress * 2, 1)
              }}
            >
              Crafting Digital Experiences Worth Remembering
            </p>

            {/* Scroll indicator — bouncing arrow animation.
                Visible during hold, fades out during exit.
                The bounce is a Framer Motion loop (not scroll-driven). */}
            <div
              className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
              style={{
                opacity: phase === "exit" ? 1 - exitProgress : 1
              }}
            >
              <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
              {/* Bouncing arrow — loops forever via Framer Motion animate */}
              <motion.svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="text-cyan-500"
                animate={{
                  y: [0, 8, 0] // Bounce: start → down 8px → back up
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <path
                  d="M12 5v14m0 0l-6-6m6 6l6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </motion.svg>
            </div>
          </div>
        </div>
      )}
    </Scene>
  )
}
