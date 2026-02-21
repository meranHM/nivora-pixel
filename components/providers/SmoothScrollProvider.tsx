// ──────────────────────────────────────────────────────────
// SmoothScrollProvider — Lenis smooth scroll + GSAP sync
// ──────────────────────────────────────────────────────────
//
// This provider initializes Lenis (smooth scroll library) and
// synchronizes it with GSAP's ScrollTrigger so that:
//
//   1. All scroll-driven animations (pins, scrub, progress)
//      receive smooth, interpolated scroll values instead of
//      the browser's native jerky scroll positions.
//
//   2. The Lenis instance is exposed via React Context so that
//      other components (like SceneController) can call
//      lenis.scrollTo() for programmatic navigation.
//
// How the sync works:
//   - Lenis takes over the scroll experience with custom easing
//   - On every Lenis scroll event, we tell ScrollTrigger to update
//   - GSAP's ticker (requestAnimationFrame loop) drives Lenis's
//     internal animation frame, keeping everything in perfect sync
//   - lagSmoothing(0) disables GSAP's frame-skipping so scroll
//     position is always up-to-date (critical for pinned scenes)
// ──────────────────────────────────────────────────────────

"use client"

import { createContext, useContext, useEffect, useRef, useSyncExternalStore } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ── Lenis Context ──
// Exposes the Lenis instance to any child component.
// We use a ref + useSyncExternalStore pattern to avoid the
// "setState in effect" lint warning while still triggering
// re-renders when Lenis becomes available.
const LenisContext = createContext<Lenis | null>(null)

/**
 * Hook to access the Lenis smooth scroll instance.
 * Returns null during SSR and before Lenis initializes.
 *
 * Usage:
 *   const lenis = useLenis()
 *   lenis?.scrollTo("#contact", { duration: 1.2 })
 */
export const useLenis = () => useContext(LenisContext)

// ── External store for Lenis instance ──
// This lets us update the Lenis reference and notify React subscribers
// without calling setState inside useEffect.
let lenisInstance: Lenis | null = null
let listeners: Array<() => void> = []

function subscribe(listener: () => void) {
  listeners.push(listener)
  return () => {
    listeners = listeners.filter(l => l !== listener)
  }
}

function getSnapshot() {
  return lenisInstance
}

function getServerSnapshot() {
  return null
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  // useSyncExternalStore subscribes to the external Lenis store.
  // When lenisInstance changes (set in useEffect), React re-renders
  // this component and the new value flows through context.
  const lenis = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Ref to track the instance for cleanup
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Initialize Lenis with smooth scrolling configuration
    const instance = new Lenis({
      duration: 1.2, // How long the smooth scroll animation takes
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out
      orientation: "vertical", // Only smooth vertical scrolling
      smoothWheel: true // Smooth mouse wheel events
    })

    // Store the instance and notify subscribers (triggers re-render)
    lenisInstance = instance
    lenisRef.current = instance
    listeners.forEach(l => l())

    // ── GSAP ↔ Lenis Synchronization ──
    //
    // Every time Lenis processes a scroll event, tell ScrollTrigger
    // to recalculate all its triggers. This ensures pinned scenes
    // update their progress values in sync with smooth scrolling.
    instance.on("scroll", ScrollTrigger.update)

    // Drive Lenis's animation loop from GSAP's ticker.
    // GSAP's ticker runs on requestAnimationFrame, so Lenis updates
    // at the same rate as all other animations — perfect sync.
    const update = (time: number) => {
      instance.raf(time * 1000) // GSAP provides seconds, Lenis expects ms
    }

    gsap.ticker.add(update)

    // Disable lag smoothing — this prevents GSAP from skipping frames
    // during heavy load, which would cause scroll position to "jump"
    // and break the smooth pinning experience.
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      instance.destroy()
      lenisInstance = null
      lenisRef.current = null
      listeners.forEach(l => l())
    }
  }, [])

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  )
}
