// ──────────────────────────────────────────────────────────
// Scene — The cinematic scroll-driven scene wrapper
// ──────────────────────────────────────────────────────────
//
// This component turns any section into a "scene" in the cinematic
// scroll experience. It pins content to the viewport and exposes
// animation phases (entry → hold → exit) to its children.
//
// How the phase system works:
//   The total scroll progress (0→1) through a pinned section is
//   divided into three phases:
//
//   |--- entry ---|---------- hold ----------|--- exit ---|
//   0          entryEnd                   exitStart       1
//
//   - ENTRY: Content animates INTO view (fade in, scale up, etc.)
//   - HOLD:  Content is fully visible. For projects, this is where
//            the crossfade between cards happens.
//   - EXIT:  Content animates OUT (fade out, drift away, etc.)
//
//   Each phase provides its own 0→1 sub-progress value so children
//   can map it directly to CSS properties like opacity and transform.
//
// Usage:
//   <Scene id="hero" pinDuration="100%" exitDuration={0.2}>
//     {({ exitProgress, phase }) => (
//       <div style={{ opacity: 1 - exitProgress }}>
//         ... hero content ...
//       </div>
//     )}
//   </Scene>
// ──────────────────────────────────────────────────────────

"use client"

import { useRef } from "react"
import { useScrollProgress } from "./useScrollProgress"

// ──────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────

/**
 * The phase data passed to scene children via the render prop.
 * Each progress value goes from 0→1 within its respective phase.
 */
export interface ScenePhases {
  /** Overall scroll progress through this entire scene (0→1) */
  progress: number
  /** Progress within the entry phase (0→1). Stays at 1 after entry completes. */
  entryProgress: number
  /** Progress within the hold phase (0→1). Only active between entry and exit. */
  holdProgress: number
  /** Progress within the exit phase (0→1). Stays at 0 until exit begins. */
  exitProgress: number
  /** Which phase is currently active — useful for conditional rendering */
  phase: "entry" | "hold" | "exit"
}

interface SceneProps {
  /** Unique identifier for this scene (becomes the element's id for navigation) */
  id: string

  /**
   * How much scroll space this scene occupies while pinned.
   * Passed to ScrollTrigger's `end: +=<pinDuration>`.
   *
   * Examples:
   *   "100%" = 1x viewport height of scroll (quick scene)
   *   "200%" = 2x viewport height (medium scene, good for reveals)
   *   "600%" = 6x viewport height (long scene, used for project crossfade)
   */
  pinDuration?: string

  /**
   * What fraction of total progress is allocated to the entry animation.
   * Range: 0 to 1. Default: 0.15 (15% of scroll devoted to entry).
   *
   * Set to 0 for the first scene (Hero) since it's already visible on load.
   */
  entryDuration?: number

  /**
   * What fraction of total progress is allocated to the exit animation.
   * Range: 0 to 1. Default: 0.15 (15% of scroll devoted to exit).
   *
   * Set to 0 for the last scene (Contact) since there's nothing after it.
   */
  exitDuration?: number

  /** Additional CSS classes for the outer container */
  className?: string

  /** Background color class. Default: "bg-navy-950" */
  bgClass?: string

  /**
   * Render prop — receives ScenePhases so children can drive their
   * own animations based on scroll progress.
   */
  children: (phases: ScenePhases) => React.ReactNode

  /** Show GSAP ScrollTrigger debug markers. Default: false */
  markers?: boolean
}

// ──────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────

export function Scene({
  id,
  pinDuration = "100%",
  entryDuration = 0.15,
  exitDuration = 0.15,
  className = "",
  bgClass = "bg-navy-950",
  children,
  markers = false
}: SceneProps) {
  // Ref for the container element that will be pinned
  const containerRef = useRef<HTMLDivElement>(null)

  // useScrollProgress creates the ScrollTrigger pin and returns
  // a reactive progress value (0→1) that updates on every scroll frame
  const { progress } = useScrollProgress(containerRef, {
    pinDuration,
    scrub: true,
    markers
  })

  // ── Phase Calculation ──────────────────────────────────
  //
  // Split the 0→1 progress into three sub-ranges:
  //
  //   [0 ........... entryEnd] = entry phase
  //   [entryEnd ... exitStart] = hold phase
  //   [exitStart .......... 1] = exit phase
  //
  // Within each phase, we compute a local 0→1 progress value.

  const holdStart = entryDuration // Where hold begins (= where entry ends)
  const holdEnd = 1 - exitDuration // Where hold ends (= where exit begins)

  // Default values (will be overwritten based on current phase)
  let phase: "entry" | "hold" | "exit" = "hold"
  let entryProgress = 1 // Default: entry is complete
  let holdProgress = 0
  let exitProgress = 0

  if (progress <= holdStart && entryDuration > 0) {
    // ── ENTRY PHASE ──
    // progress is between 0 and entryDuration
    // entryProgress maps this range to 0→1
    phase = "entry"
    entryProgress = entryDuration > 0 ? progress / entryDuration : 1
    holdProgress = 0
    exitProgress = 0
  } else if (progress >= holdEnd && exitDuration > 0) {
    // ── EXIT PHASE ──
    // progress is between (1 - exitDuration) and 1
    // exitProgress maps this range to 0→1
    phase = "exit"
    entryProgress = 1
    holdProgress = 1
    exitProgress = exitDuration > 0 ? (progress - holdEnd) / exitDuration : 1
  } else {
    // ── HOLD PHASE ──
    // progress is between entryDuration and (1 - exitDuration)
    // holdProgress maps this range to 0→1
    phase = "hold"
    entryProgress = 1
    holdProgress = holdEnd > holdStart ? (progress - holdStart) / (holdEnd - holdStart) : 0
    exitProgress = 0
  }

  // Bundle phase data for the render prop
  const phases: ScenePhases = {
    progress,
    entryProgress,
    holdProgress,
    exitProgress,
    phase
  }

  return (
    <section
      ref={containerRef}
      id={id}
      data-scene={id} // data attribute for easy querying/debugging
      className={`relative h-screen w-full overflow-hidden ${bgClass} ${className}`}
    >
      {/* Pass phase data to children so they can animate accordingly */}
      {children(phases)}
    </section>
  )
}
