// ──────────────────────────────────────────────────────────
// ContactScene — The final scene (call to action)
// ──────────────────────────────────────────────────────────
//
// A centered layout with a large heading, email CTA with magnetic
// effect, and social links. This is the last scene in the cinematic
// scroll — there's no exit animation since the page ends here.
//
// Scene configuration:
//   - pinDuration: "100%" (1x viewport of scroll while pinned)
//   - entryDuration: 0.3 (30% of scroll = dramatic scale-in entrance)
//   - exitDuration: 0 (no exit — this is the final scene)
//
// Entry animation (scale-in from center):
//   As entryProgress goes from 0 → 1:
//     0.00 → 0.40: Heading scales from 0.9→1, blur dissolves, fades in
//     0.30 → 0.60: Email CTA slides up + fades in
//     0.50 → 0.75: Social links stagger in one by one
//     0.70 → 0.90: Footer copyright fades in
// ──────────────────────────────────────────────────────────

"use client"

import { motion } from "framer-motion"
import { MagneticButton } from "@/components/ui/MagneticButton"
import { Scene } from "@/components/animations/ScrollAnimation"
import { clamp } from "@/lib/gsap-config"

export function ContactScene() {
  // Social media links — icon text is placeholder (replace with SVG icons later)
  const socialLinks = [
    { name: "Twitter", href: "#", icon: "X" },
    { name: "Dribbble", href: "#", icon: "Dr" },
    { name: "GitHub", href: "#", icon: "Gh" },
    { name: "LinkedIn", href: "#", icon: "In" }
  ]

  return (
    <Scene
      id="contact"
      pinDuration="100%" // 1x viewport of scroll while pinned
      entryDuration={0.3} // 30% of scroll for dramatic entry
      exitDuration={0} // No exit — final scene
      bgClass="bg-navy-950"
    >
      {({ entryProgress }) => {
        // ── Entry animation helper ──
        // Compute a 0→1 progress for an element with a given start and duration
        const elProgress = (start: number, duration: number) =>
          clamp((entryProgress - start) / duration, 0, 1)

        // ── Heading animation ──
        // Scale up from 0.9 → 1, blur dissolves from 10px → 0, fades in
        const headingP = elProgress(0.0, 0.4)
        const headingScale = 0.9 + headingP * 0.1 // 0.9 → 1.0
        const headingBlur = (1 - headingP) * 10 // 10px → 0px

        // ── Email CTA animation ──
        // Slides up from 30px below + fades in, delayed after heading
        const ctaP = elProgress(0.3, 0.3)

        // ── Social links animation ──
        // Each link staggers in 0.05 apart starting at entryProgress 0.5
        const socialProgresses = socialLinks.map((_, i) => elProgress(0.5 + i * 0.05, 0.15))

        // ── Footer animation ──
        const footerP = elProgress(0.7, 0.2)

        return (
          <div className="relative h-full w-full flex flex-col items-center justify-center px-8 py-32 overflow-hidden">
            {/* Background radial gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-cyan-900/10 via-transparent to-transparent opacity-50" />

            <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
              {/* ═══════════════════════════════════════════
                  HEADING — Scale-in with blur dissolve
                  ═══════════════════════════════════════════ */}
              <div
                className="space-y-6"
                style={{
                  opacity: headingP,
                  transform: `scale(${headingScale})`,
                  filter: `blur(${headingBlur}px)`
                }}
              >
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  Let&apos;s Create Something
                  <br />
                  <span className="text-cyan-400">Unforgettable</span>
                </h2>
                <p className="text-xl text-gray-400">
                  Have a project in mind? We&apos;d love to hear about it.
                </p>
              </div>

              {/* ═══════════════════════════════════════════
                  EMAIL CTA — Slides up with magnetic effect
                  ═══════════════════════════════════════════ */}
              <div
                className="pt-8"
                style={{
                  opacity: ctaP,
                  transform: `translateY(${(1 - ctaP) * 30}px)` // Slides up 30px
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
                  {/* Bouncing arrow — Framer Motion loop animation (not scroll-driven) */}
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
              </div>

              {/* ═══════════════════════════════════════════
                  SOCIAL LINKS — Staggered scale-in
                  Each link appears 0.05 apart in entryProgress
                  ═══════════════════════════════════════════ */}
              <div className="flex items-center justify-center gap-6 pt-12">
                {socialLinks.map((link, i) => {
                  const p = socialProgresses[i]
                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-700
                               text-gray-400 hover:border-cyan-500/60 hover:text-cyan-400 transition-all duration-300
                               hover:bg-cyan-500/5 group"
                      aria-label={link.name}
                      style={{
                        opacity: p,
                        transform: `scale(${0.8 + p * 0.2})` // 0.8 → 1.0
                      }}
                      // Hover/tap animations — still use Framer Motion (not scroll-driven)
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
                  )
                })}
              </div>
            </div>

            {/* ═══════════════════════════════════════════
                FOOTER — Fades in last
                ═══════════════════════════════════════════ */}
            <div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
              style={{ opacity: footerP }}
            >
              <p className="text-sm text-gray-500">&copy; 2025 NivoraPixel. Crafted with precision.</p>
            </div>
          </div>
        )
      }}
    </Scene>
  )
}
