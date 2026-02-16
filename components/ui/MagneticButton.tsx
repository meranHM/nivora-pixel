"use client"

import { useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"

interface MagneticButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
  strength?: number // Magnetic pull strength (0-1)
  radius?: number // Activation radius in pixels
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.3,
  radius = 80
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = button.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2
      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY)

      if (distance < radius) {
        const pullStrength = 1 - distance / radius
        const pullX = (e.clientX - centerX) * pullStrength * strength
        const pullY = (e.clientY - centerY) * pullStrength * strength

        gsap.to(button, {
          x: pullX,
          y: pullY,
          duration: 0.3,
          ease: "power2.out"
        })
      } else {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.5)"
        })
      }
    }

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)"
      })
      setIsHovered(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    button.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      button.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [strength, radius])

  const baseClasses = `
    inline-flex items-center gap-2 px-8 py-4 
    border border-cyan-500/30 rounded-full 
    hover:border-cyan-500/60 transition-colors duration-300
    backdrop-blur-sm bg-cyan-500/5 text-white
    relative overflow-hidden
    ${className}
  `

  const content = (
    <>
      <span className="relative z-10">{children}</span>

      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-500/20 to-blue-500/20 z-0"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={baseClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={baseClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {content}
    </motion.button>
  )
}
