"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import gsap from "gsap"
import { ParticleCanvas } from "@/components/animations/ParticleCanvas"
import { GrainOverlay } from "@/components/animations/GrainOverlay"
import { easings } from "@/lib/gsap-config"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoContainerRef = useRef<HTMLDivElement>(null)

  // Scroll progress for logo shrink/position animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Transform logo based on scroll
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.7, 0.4])
  const logoY = useTransform(scrollYProgress, [0, 0.5, 1], ["0vh", "-15vh", "-42vh"])
  const logoX = useTransform(scrollYProgress, [0, 0.5, 1], ["0vw", "-35vw", "-42vw"])
  const taglineOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 0.5, 0])
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  // Entrance animation sequence
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // 1. Draw the neon frame (SVG stroke animation)
      tl.from(".logo-frame rect", {
        strokeDasharray: 1000,
        strokeDashoffset: 1000,
        duration: 1.8,
        ease: easings.entrance
      })

        // 2. Fade in the "N" letter
        .from(
          ".logo-n",
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.6,
            ease: easings.smooth
          },
          "-=0.6"
        ) // Start 0.6s before previous animation ends

        // 3. Reveal "NivoraPixel" with letter spacing animation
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

        // 4. Fade in tagline with blur effect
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

        // 5. Fade in scroll indicator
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
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-950"
    >
      {/* Ambient background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/20 via-transparent to-transparent opacity-50" />

      {/* Particle system - Static in Phase 2, animated in Phase 3 */}
      <ParticleCanvas animate={true} particleCount={40} speed={0.15} />

      {/* Grain overlay - Static in Phase 2, animated in Phase 3 */}
      <GrainOverlay animate={true} opacity={0.03} />

      {/* Logo container with scroll-based transform */}
      <motion.div
        ref={logoContainerRef}
        style={{
          scale: logoScale,
          y: logoY,
          x: logoX
        }}
        className="relative z-10 flex flex-col items-center justify-center gap-8 px-4"
      >
        {/* Logo frame with SVG */}
        <div className="relative">
          <svg
            width="400"
            height="120"
            viewBox="0 0 400 120"
            className="logo-frame drop-shadow-glow-cyan"
          >
            {/* Neon frame - will be drawn with animation */}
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

          {/* Logo text overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-3">
              {/* N letter - fades in after frame */}
              <span className="logo-n text-6xl font-bold text-cyan-400 tracking-wider text-glow-cyan">
                N
              </span>
              {/* Brand name - letter spacing animation */}
              <span className="logo-text text-4xl font-bold text-white tracking-widest">
                ivoraPixel
              </span>
            </div>
          </div>
        </div>

        {/* Tagline - fades with scroll */}
        <motion.p
          style={{ opacity: taglineOpacity }}
          className="tagline text-lg text-gray-400 tracking-wide text-center max-w-md"
        >
          Crafting Digital Experiences Worth Remembering
        </motion.p>

        {/* Scroll indicator - fades early on scroll */}
        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="text-cyan-500"
            animate={{
              y: [0, 8, 0]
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
        </motion.div>
      </motion.div>

      {/* Sticky logo that appears after scroll - for navigation */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0.8, 1], [0, 1])
        }}
        className="fixed top-6 left-8 z-50 pointer-events-none"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-cyan-400">N</span>
          <span className="text-sm font-bold text-white tracking-widest">IVORAPIXEL</span>
        </div>
      </motion.div>
    </section>
  )
}
