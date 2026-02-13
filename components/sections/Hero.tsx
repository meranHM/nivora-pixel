"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import gsap from "gsap"
import { ParticleCanvas } from "../animations/ParticleCanvas"
import GrainOverlay from "../animations/GrainOverlay"

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Transforming Logo size/position based on scroll
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.4])
  const logoY = useTransform(scrollYProgress, [0, 0.5, 1], ["0vh", "-10vh", "-40vh"])

  // Logo draw animation on mount
  useEffect(() => {
    const tl = gsap.timeline()

    tl.from(".logo-frame path", {
      drawSVG: "0%",
      duration: 1.8,
      ease: "expo.out"
    })
      .from(
        ".logo-n",
        {
          opacity: 0,
          scale: 0.95,
          duration: 0.6,
          ease: "power2.out"
        },
        "-=0.6"
      )
      .from(
        ".logo-text",
        {
          letterSpacing: "0.5em",
          opacity: 0,
          duration: 0.8,
          ease: "power2.out"
        },
        "-=0.3"
      )
      .from(".tagline", {
        y: 20,
        opacity: 20,
        filter: "blur(10px)",
        duration: 0.5,
        ease: "power2.out"
      })
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      <ParticleCanvas />
      <GrainOverlay />

      <motion.div
        ref={logoRef}
        style={{ scale: logoScale, y: logoY }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        {/* Logo SVG and Text */}
      </motion.div>
    </section>
  )
}

export default Hero
