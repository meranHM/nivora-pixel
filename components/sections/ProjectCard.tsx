"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import Image from "next/image"
import { MagneticButton } from "../ui/MagneticButton"

interface Project {
  title: string
  description: string
  image: string
  tech: string[]
  link: string
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const isEven = index % 2 === 0

  return (
    <motion.article
      ref={ref}
      style={{ perspective: "1000px" }}
      className="relative h-screen flex items-center px-16"
    >
      <motion.div
        initial={{ opacity: 0, rotateY: isEven ? -5 : 5 }}
        animate={isInView ? { opacity: 1, rotateY: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`grid grid-cols-2 gap-16 w-full ${isEven ? "" : "direction-rtl"}`}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
          animate={isInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.3, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-4/3 overflow-hidden rounded-lg"
        >
          <Image src={project.image} alt={project.title} fill className="object-cover" />
        </motion.div>

        {/* Content */}
        <div className="flex flex-col justify-center space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl font-bold tracking-tight"
          >
            {project.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg text-gray-400"
          >
            {project.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <MagneticButton href={project.link}>View Project →</MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </motion.article>
  )
}
