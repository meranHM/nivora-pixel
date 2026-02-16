"use client"

import { motion } from "framer-motion"
import { MagneticButton } from "@/components/ui/MagneticButton"
import { fadeSlideUp, scaleIn, staggerContainer, viewportConfig } from "@/lib/animation-variants"

export function Contact() {
  const socialLinks = [
    { name: "Twitter", href: "#", icon: "X" },
    { name: "Dribbble", href: "#", icon: "Dr" },
    { name: "GitHub", href: "#", icon: "Gh" },
    { name: "LinkedIn", href: "#", icon: "In" }
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-navy-950 px-8 py-32 overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-900/10 via-transparent to-transparent opacity-50" />

      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        {/* Heading */}
        <motion.div
          className="space-y-6"
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            variants={fadeSlideUp}
          >
            Let&apos;s Create Something
            <br />
            <span className="text-cyan-400">Unforgettable</span>
          </motion.h2>
          <motion.p className="text-xl text-gray-400" variants={fadeSlideUp}>
            Have a project in mind? We&apos;d love to hear about it.
          </motion.p>
        </motion.div>

        {/* Email CTA with magnetic effect */}
        <motion.div
          className="pt-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportConfig}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <MagneticButton
            href="mailto:hello@nivorapixel.com"
            strength={0.4}
            radius={120}
            className="px-12 py-6 bg-linear-to-r from-cyan-500/10 to-blue-500/10"
          >
            <span className="text-2xl md:text-3xl font-bold group-hover:text-cyan-400 transition-colors">
              hello@nivorapixel.com
            </span>
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              className="text-cyan-400"
              animate={{
                x: [0, 4, 0],
                y: [0, -4, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <path
                d="M7 17L17 7m0 0H7m10 0v10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </motion.svg>
          </MagneticButton>
        </motion.div>

        {/* Social Links with stagger animation */}
        <motion.div
          className="flex items-center justify-center gap-6 pt-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {socialLinks.map(link => (
            <motion.a
              key={link.name}
              href={link.href}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-700 
                       text-gray-400 hover:border-cyan-500/60 hover:text-cyan-400 transition-all duration-300
                       hover:bg-cyan-500/5 group"
              aria-label={link.name}
              variants={scaleIn}
              whileHover={{
                scale: 1.1,
                rotate: 5,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                className="text-sm font-bold"
                whileHover={{
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.3 }
                }}
              >
                {link.icon}
              </motion.span>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportConfig}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <p className="text-sm text-gray-500">© 2025 NivoraPixel. Crafted with precision.</p>
      </motion.div>
    </section>
  )
}
