// ──────────────────────────────────────────────────────────
// useScrollProgress — Core hook for the cinematic scene system
// ──────────────────────────────────────────────────────────
//
// Creates a GSAP ScrollTrigger that PINS a container element to the
// viewport and tracks scroll progress through the pinned duration.
//
// How it works:
//   1. The container element is pinned (position: fixed) by ScrollTrigger
//   2. GSAP creates extra scroll space equal to `pinDuration`
//   3. As the user scrolls through this virtual space, `progress` goes 0→1
//   4. The progress value is returned via React state, causing re-renders
//      on every scroll frame so children can animate based on it
//
// This hook is the foundation — the Scene component uses it to split
// progress into entry/hold/exit phases for cinematic transitions.
// ──────────────────────────────────────────────────────────

"use client"

import { useEffect, useRef, useState, type RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Ensure ScrollTrigger is registered
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface UseScrollProgressOptions {
  /**
   * How much scroll space the pin creates (the "virtual" scroll distance).
   * This controls how long the section stays pinned while the user scrolls.
   *
   * Examples:
   *   "100%" = 1x viewport height of scroll while pinned
   *   "600%" = 6x viewport heights (used for projects with 5 sub-scenes)
   *   "2000px" = exactly 2000 pixels of scroll
   */
  pinDuration?: string

  /**
   * Whether to link animation progress to scroll position.
   * - true: progress updates continuously as user scrolls (default)
   * - number: adds smoothing (e.g., 0.5 = half-second lag behind scroll)
   */
  scrub?: boolean | number

  /**
   * Where the pin starts relative to the trigger element and viewport.
   * "top top" = pin starts when element's top hits viewport's top (default)
   */
  start?: string

  /**
   * Show debug markers in the viewport. Useful during development.
   * Shows green (start) and red (end) lines on screen.
   */
  markers?: boolean
}

export function useScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  options: UseScrollProgressOptions = {}
) {
  // progress: 0 at pin start, 1 at pin end
  const [progress, setProgress] = useState(0)

  // Keep a ref to the ScrollTrigger instance for cleanup and external access
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Destructure options with sensible defaults
    const {
      pinDuration = "100%",
      scrub = true,
      start = "top top",
      markers = false
    } = options

    // Create the ScrollTrigger that pins this element.
    //
    // How pinning works:
    //   - ScrollTrigger takes the element out of normal flow (position: fixed)
    //   - It inserts a spacer div in its place to maintain document flow
    //   - The `end` value ("+=" + pinDuration) determines how much
    //     virtual scroll space is created
    //   - `onUpdate` fires on every scroll frame with self.progress (0→1)
    scrollTriggerRef.current = ScrollTrigger.create({
      trigger: el,
      pin: true, // Pin element to viewport while scrolling through duration
      scrub: scrub, // Link animation to scroll position (not time-based)
      start: start, // When to start pinning
      end: `+=${pinDuration}`, // How much scroll space the pin occupies
      markers: markers, // Debug markers (remove in production)
      pinSpacing: true, // Add spacing to push subsequent content down
      anticipatePin: 1, // Prevent jank when pin starts (pre-calculates 1s ahead)
      onUpdate: (self) => {
        // self.progress goes from 0 to 1 across the entire pin duration.
        // Setting state here causes a re-render, which propagates the
        // progress value to all children via the Scene render prop.
        setProgress(self.progress)
      }
    })

    return () => {
      // Clean up: kill this specific ScrollTrigger when the component unmounts
      scrollTriggerRef.current?.kill()
      scrollTriggerRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Run once on mount — refs are stable, options shouldn't change

  return { progress, scrollTrigger: scrollTriggerRef }
}
