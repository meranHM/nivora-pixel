// ──────────────────────────────────────────────────────────
// ProjectSlide — A single project as a full-viewport slide
// ──────────────────────────────────────────────────────────
//
// In the cinematic scene system, projects are no longer stacked
// vertically. Instead, they are layered on top of each other
// (position: absolute) within the ProjectsScene container, and
// only one is visible at a time.
//
// Visibility is controlled by the PARENT (ProjectsScene) via
// the `style` prop — the parent computes opacity, translateY,
// and scale based on scroll progress and passes them down.
//
// This component is a "dumb" display component — it doesn't
// know about scroll progress. It just renders the project
// content and applies whatever styles the parent gives it.
//
// Interactive elements (image hover, tech pill hover, magnetic
// CTA button) still use Framer Motion for hover/tap — these
// are user-initiated, not scroll-driven.
// ──────────────────────────────────────────────────────────

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { MagneticButton } from "@/components/ui/MagneticButton"
import type { Project } from "@/types/projects"

interface ProjectSlideProps {
  /** The project data to display */
  project: Project
  /** Index in the projects array (used for alternating layout) */
  index: number
  /**
   * Inline styles from the parent that control visibility.
   * The parent (ProjectsScene) computes these from scroll progress:
   *   - opacity: 0 (invisible) → 1 (fully visible)
   *   - transform: translateY + scale for slide effect
   */
  style: React.CSSProperties
}

export function ProjectSlide({ project, index, style }: ProjectSlideProps) {
  // Alternate layout: even index = image left, odd = image right
  const isEven = index % 2 === 0

  // Determine if this slide is interactive based on its opacity.
  // When opacity is below 0.3, the slide is mostly invisible,
  // so we disable pointer events to prevent clicking hidden slides.
  const isInteractive = style.opacity !== undefined && Number(style.opacity) > 0.3

  return (
    <article
      className="absolute inset-0 flex items-center px-8 md:px-16"
      style={{
        ...style,
        // Prevent clicking on invisible/nearly-invisible slides
        pointerEvents: isInteractive ? "auto" : "none",
        // GPU compositing hint — tells the browser this element will
        // animate frequently, so it should be promoted to its own layer
        willChange: "transform, opacity"
      }}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full max-w-7xl mx-auto ${
          isEven ? "" : "lg:direction-rtl"
        }`}
      >
        {/* ═══════════════════════════════════════════
            IMAGE — Full project screenshot/mockup
            Hover effect still uses Framer Motion (user-initiated)
            ═══════════════════════════════════════════ */}
        <motion.div
          className={`relative aspect-4/3 overflow-hidden rounded-lg bg-navy-900 ${
            isEven ? "" : "lg:order-2"
          }`}
          // Hover: subtle lift + scale (Framer Motion, not scroll-driven)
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

          {/* Gradient overlay — appears on hover for better text contrast */}
          <div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* ═══════════════════════════════════════════
            CONTENT — Project info, tech stack, CTA
            No scroll-triggered animations — content is always
            "revealed" and visibility comes from parent's style prop
            ═══════════════════════════════════════════ */}
        <div className={`flex flex-col justify-center space-y-6 ${isEven ? "" : "lg:order-1"}`}>
          {/* Year tag */}
          <div className="inline-flex">
            <span className="text-sm text-cyan-400 font-mono tracking-wider">{project.year}</span>
          </div>

          {/* Project title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            {project.title}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack pills — hover effect via Framer Motion */}
          <div className="flex flex-wrap gap-2 pt-4">
            {project.tech.map((item, i) => (
              <motion.span
                key={i}
                className="px-3 py-1 text-sm text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full
                         hover:bg-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>

          {/* CTA Button — magnetic pull effect on hover */}
          <div className="pt-4">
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
          </div>
        </div>
      </div>
    </article>
  )
}
