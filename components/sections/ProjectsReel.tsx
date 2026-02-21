// ──────────────────────────────────────────────────────────
// ProjectsScene — The project showcase with crossfade transitions
// ──────────────────────────────────────────────────────────
//
// This is the most complex scene in the cinematic scroll system.
// Instead of stacking project cards vertically, ALL projects are
// layered on top of each other (position: absolute) and only one
// is visible at a time. Scrolling crossfades between projects.
//
// Scene configuration:
//   - pinDuration: "600%" (6x viewport of scroll while pinned)
//   - entryDuration: 0.1 (10% = "Selected Work" header fades in)
//   - exitDuration: 0.08 (8% = dark overlay fades in before About)
//
// How the crossfade works:
//   During the HOLD phase, holdProgress goes from 0 → 1.
//   We multiply it by the number of projects to get `activeFloat`:
//
//     activeFloat = holdProgress × projectCount
//
//   This gives us a floating-point "current project index":
//     - activeFloat = 0.0: Project 0 is fully visible
//     - activeFloat = 0.5: Halfway between Project 0 and 1
//     - activeFloat = 2.3: Project 2 is mostly visible, 3 is starting
//
//   For each project, we compute how far it is from activeFloat:
//     diff = projectIndex - activeFloat
//
//   Based on diff:
//     - diff ≈ 0: Project is active (opacity 1, centered)
//     - diff > 0: Project is in the future (below, invisible)
//     - diff < 0: Project has passed (above, invisible)
//
//   The transition zone is ±0.5 around activeFloat, creating a
//   smooth crossfade where one project fades out while the next
//   fades in simultaneously.
// ──────────────────────────────────────────────────────────

"use client"

import { ProjectSlide } from "./ProjectCard"
import { projectsData } from "@/lib/data/projects"
import { Scene } from "@/components/animations/ScrollAnimation"
import { clamp } from "@/lib/gsap-config"

// ──────────────────────────────────────────────────────────
// Crossfade Transform Calculator
// ──────────────────────────────────────────────────────────
//
// Given a project's index and the current activeFloat,
// compute the opacity, Y position, and scale for that project.
//
// Visualization of the transition zone:
//
//   opacity
//     1 ┤        ╱‾‾‾‾‾‾‾‾‾‾╲
//       │       ╱              ╲
//       │      ╱                ╲
//     0 ┤─────╱──────────────────╲─────
//       └──────┼───────┼───────┼──────
//           -0.5       0      +0.5
//                   diff (distance from activeFloat)

function getProjectTransform(index: number, activeFloat: number) {
  // How far this project is from the "active" position
  // Negative = already scrolled past, Positive = hasn't appeared yet
  const diff = index - activeFloat

  if (diff < -0.5) {
    // ── PAST ── This project has been scrolled past.
    // Fully invisible, shifted upward.
    return { opacity: 0, y: "-30%", scale: 0.95 }
  }

  if (diff > 0.5) {
    // ── FUTURE ── This project hasn't appeared yet.
    // Fully invisible, shifted downward.
    return { opacity: 0, y: "30%", scale: 0.95 }
  }

  // ── ACTIVE ZONE ── This project is currently transitioning.
  // diff is between -0.5 and +0.5
  //
  // Opacity peaks at 1 when diff = 0 (project is exactly active)
  // and drops to 0 at diff = ±0.5 (project is half-gone)
  const opacity = 1 - Math.abs(diff) * 2

  // Y position: slides upward as the project moves into the "past"
  // At diff = 0: y = 0% (centered)
  // At diff = -0.5: y = 30% upward
  // At diff = +0.5: y = -30% downward (below viewport)
  const y = diff * -60

  // Scale: slightly smaller when not fully active
  const scale = 1 - Math.abs(diff) * 0.1

  return {
    opacity: clamp(opacity, 0, 1),
    y: `${y}%`,
    scale: clamp(scale, 0.9, 1)
  }
}

// ──────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────

export function ProjectsScene() {
  const projectCount = projectsData.length

  return (
    <Scene
      id="projects"
      pinDuration="600%" // 6x viewport of scroll (1 for header + 5 for projects)
      entryDuration={0.1} // 10% of scroll for header reveal
      exitDuration={0.08} // 8% of scroll for dark transition overlay
      bgClass="bg-bg-darker"
    >
      {({ entryProgress, holdProgress, exitProgress, phase }) => {
        // ── Active project calculation ──
        // holdProgress (0→1) × projectCount = floating-point project index
        // Example with 5 projects:
        //   holdProgress 0.0 → activeFloat 0.0 → Project 0
        //   holdProgress 0.2 → activeFloat 1.0 → Project 1
        //   holdProgress 0.5 → activeFloat 2.5 → Between Project 2 and 3
        //   holdProgress 1.0 → activeFloat 5.0 → End
        //
        // We clamp to (projectCount - 1) so the last project stays
        // fully visible at the end of the hold phase.
        const activeFloat = clamp(holdProgress * projectCount, 0, projectCount - 0.001)

        // The integer index of the currently active project (for the counter display)
        const activeIndex = Math.min(Math.floor(activeFloat), projectCount - 1)

        return (
          <div className="relative h-full w-full">
            {/* ═══════════════════════════════════════════
                SECTION HEADER — "Selected Work" / "Featured Projects"
                Fades in during entry, stays during hold, fades during exit
                ═══════════════════════════════════════════ */}
            <div
              className="absolute top-8 left-8 md:left-16 z-20"
              style={{
                // Entry: slides up from 30px below + fades in
                opacity: phase === "entry"
                  ? entryProgress
                  : phase === "exit"
                    ? 1 - exitProgress * 0.5 // Partially fades during exit
                    : 1,
                transform: `translateY(${phase === "entry" ? (1 - entryProgress) * 30 : 0}px)`
              }}
            >
              <span className="text-sm text-cyan-400 font-mono tracking-wider uppercase">
                Selected Work
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
                Featured Projects
              </h2>
            </div>

            {/* ═══════════════════════════════════════════
                PROJECT COUNTER — "01 / 05"
                Shows which project is currently active.
                Only visible during the hold phase.
                ═══════════════════════════════════════════ */}
            <div
              className="absolute bottom-8 right-8 md:right-16 z-20 text-sm font-mono text-gray-500"
              style={{
                opacity: phase === "hold" ? 1 : 0,
                transition: "opacity 0.3s ease"
              }}
            >
              {/* Pad with leading zero: "01", "02", etc. */}
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-2 text-gray-700">/</span>
              {String(projectCount).padStart(2, "0")}
            </div>

            {/* ═══════════════════════════════════════════
                SCROLL PROGRESS BAR
                A thin bar at the bottom showing how far through
                the projects section the user has scrolled.
                ═══════════════════════════════════════════ */}
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-800 z-20">
              <div
                className="h-full bg-cyan-500 origin-left"
                style={{
                  // scaleX for the progress bar — GPU-composited (no layout)
                  transform: `scaleX(${holdProgress})`,
                  transition: "transform 0.1s linear"
                }}
              />
            </div>

            {/* ═══════════════════════════════════════════
                PROJECT SLIDES — All stacked absolutely
                Each slide's visibility is computed from its
                distance to activeFloat via getProjectTransform()
                ═══════════════════════════════════════════ */}
            {projectsData.map((project, index) => {
              // Compute this project's visual state based on scroll progress
              const transform = getProjectTransform(index, activeFloat)

              return (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={index}
                  style={{
                    opacity: transform.opacity,
                    transform: `translateY(${transform.y}) scale(${transform.scale})`
                  }}
                />
              )
            })}

            {/* ═══════════════════════════════════════════
                EXIT OVERLAY — Darkens to transition to About
                A black overlay that fades in during the exit phase,
                creating a smooth "scene cut" to the next section.
                ═══════════════════════════════════════════ */}
            {phase === "exit" && (
              <div
                className="absolute inset-0 bg-navy-950 z-30 pointer-events-none"
                style={{ opacity: exitProgress }}
              />
            )}
          </div>
        )
      }}
    </Scene>
  )
}
