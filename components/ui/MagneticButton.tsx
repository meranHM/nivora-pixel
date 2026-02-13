"use client"

import { useRef, useState } from "react"
import { motion } from "motion/react"
import gsap from "gsap"

export function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return

    const { left, top, width, height } = buttonRef.current.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY)

    const radius = 80
    if (distance < radius) {
      const strength = 1 - distance / radius
      const pullX = (e.clientX - centerX) * strength * 0.3
      const pullY = (e.clientY - centerY) * strength * 0.3

      gsap.to(buttonRef.current, {
        x: pullX,
        y: pullY,
        duration: 0.3,
        ease: "power2.out"
      })
    }
  }

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    })
    setIsHovered(false)
  }

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="inline-flex items-center gap-2 px-8 py-4 border border-cyan-500/30 rounded-full hover:border-cyan-500/60 transition-colors duration-300 backdrop-blur-sm bg-cyan-500/5"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <span className="relative z-10">{children}</span>
      {isHovered && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-500/20 to-blue-500/20"
        />
      )}
    </motion.a>
  )
}
