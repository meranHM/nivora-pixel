"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
}

interface ParticleCanvasProps {
  animate?: boolean
  particleCount?: number
  speed?: number
}

export function ParticleCanvas({
  animate = false,
  particleCount = 40,
  speed = 0.2
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Setting Canvas Size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    setCanvasSize()

    // Initializing particles
    const initParticles = () => {
      particlesRef.current = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3
      }))
    }
    initParticles()

    // Drawing particles
    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach(particle => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)

        // Creating gradient for glow effect
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size * 3
        )
        gradient.addColorStop(0, `rgba(0, 255, 255, ${particle.opacity})`)
        gradient.addColorStop(0.5, `rgba(0, 255, 255, ${particle.opacity * 0.3})`)
        gradient.addColorStop(1, "rgba(0, 255, 255, 0)")

        ctx.fillStyle = gradient
        ctx.fill()
      })
    }

    // Update particle positions
    const updateParticles = () => {
      if (!animate) return

      particlesRef.current.forEach(particle => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrapping around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0
      })
    }

    // Animation loop
    const animateLoop = () => {
      updateParticles()
      drawParticles()
      animationFrameRef.current = requestAnimationFrame(animateLoop)
    }

    // Initial draw
    drawParticles()

    // Starting animation loop if animate is true
    if (animate) {
      animateLoop()
    }

    // Handling resize
    const handleResize = () => {
      setCanvasSize()
      initParticles()
      drawParticles()
    }
    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [animate, particleCount, speed])

  // Respecting prefers-reduced-motion
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false

  if (prefersReducedMotion && animate) {
    return null // We don't render animated particles if user prefers reduced motion
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
