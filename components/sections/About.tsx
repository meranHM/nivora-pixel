"use client"

import { motion } from "framer-motion"
import { staggerContainer, staggerItem, viewportConfig } from "@/lib/animation-variants"

export function About() {
  const processSteps = [
    {
      number: "01",
      title: "Concept",
      description:
        "We start by understanding your vision, audience, and goals to craft a strategic foundation."
    },
    {
      number: "02",
      title: "Choreography",
      description:
        "Every interaction is designed with intention—mapping user journeys and scroll narratives."
    },
    {
      number: "03",
      title: "Craft",
      description:
        "Meticulous execution brings the vision to life with precision, performance, and polish."
    }
  ]

  return (
    <section className="relative min-h-screen flex items-center bg-navy-950 px-8 md:px-16 py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-900/5 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Manifesto */}
          <div className="space-y-8">
            <motion.span
              className="text-sm text-cyan-400 font-mono tracking-wider uppercase"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.6 }}
            >
              Philosophy
            </motion.span>

            <motion.div
              className="space-y-6 text-2xl md:text-3xl lg:text-4xl font-light text-white leading-relaxed"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
            >
              <motion.p variants={staggerItem}>
                We believe in <span className="text-cyan-400 font-medium">craft over speed</span>.
              </motion.p>
              <motion.p variants={staggerItem} className="text-right">
                In <span className="text-cyan-400 font-medium">atmosphere over clutter</span>.
              </motion.p>
              <motion.p variants={staggerItem}>
                In digital experiences that{" "}
                <span className="text-cyan-400 font-medium">linger</span> long after the browser
                closes.
              </motion.p>
            </motion.div>

            <motion.p
              className="text-lg text-gray-400 leading-relaxed pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Every project is an opportunity to push boundaries, challenge conventions, and create
              something that doesn&apos;t just function—but resonates.
            </motion.p>
          </div>

          {/* Right: Process */}
          <div className="space-y-8">
            <motion.span
              className="text-sm text-cyan-400 font-mono tracking-wider uppercase"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our Process
            </motion.span>

            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="group relative border-l-2 border-cyan-500/20 pl-8 pb-8 last:pb-0
                           hover:border-cyan-500/40 transition-colors duration-300"
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportConfig}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                >
                  {/* Number dot */}
                  <motion.div
                    className="absolute -left-2.25 top-0 w-4 h-4 bg-cyan-500 rounded-full
                             group-hover:scale-125 transition-transform duration-300"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={viewportConfig}
                    transition={{
                      duration: 0.4,
                      delay: 0.4 + index * 0.1,
                      ease: [0.34, 1.56, 0.64, 1]
                    }}
                  />

                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-mono text-cyan-400">{step.number}</span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
