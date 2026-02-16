"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { MagneticButton } from "@/components/ui/MagneticButton"

export interface Project {
  id: string
  title: string
  description: string
  image: string
  tech: string[]
  year: string
  link: string
}

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const isEven = index % 2 === 0

  return (
    <motion.article
      ref={ref}
      className="relative min-h-screen flex items-center px-8 md:px-16 py-20"
      style={{
        perspective: "1000px"
      }}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full max-w-7xl mx-auto ${
          isEven ? "" : "lg:direction-rtl"
        }`}
      >
        {/* Image with 3D tilt and reveal animation */}
        <motion.div
          className={`relative aspect-4/3 overflow-hidden rounded-lg bg-navy-900 ${
            isEven ? "" : "lg:order-2"
          }`}
          initial={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)",
            rotateY: isEven ? -5 : 5
          }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  rotateY: 0
                }
              : {}
          }
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.1
          }}
          whileHover={{
            scale: 1.02,
            y: -8,
            transition: { duration: 0.4 }
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Overlay gradient on hover */}
          <motion.div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Content */}
        <div className={`flex flex-col justify-center space-y-6 ${isEven ? "" : "lg:order-1"}`}>
          {/* Year tag - reveal with delay */}
          <motion.div
            className="inline-flex"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-sm text-cyan-400 font-mono tracking-wider">{project.year}</span>
          </motion.div>

          {/* Title - slide up with stagger */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {project.title}
          </motion.h2>

          {/* Description - slide up with stagger */}
          <motion.p
            className="text-lg md:text-xl text-gray-400 leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              delay: 0.5,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {project.description}
          </motion.p>

          {/* Tech stack pills - staggered reveal on scroll */}
          <motion.div
            className="flex flex-wrap gap-2 pt-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {project.tech.map((item, i) => (
              <motion.span
                key={i}
                className="px-3 py-1 text-sm text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full
                         hover:bg-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.7 + i * 0.05, // Stagger each pill
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Button - magnetic interaction */}
          <motion.div
            className="pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <MagneticButton href={project.link} strength={0.3} radius={100}>
              <span>View Project</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                className="text-cyan-400 transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M7 3l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </motion.article>
  )
}
