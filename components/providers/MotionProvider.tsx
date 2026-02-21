// ──────────────────────────────────────────────────────────
// SceneController — Top-level orchestrator for the cinematic scene system
// ──────────────────────────────────────────────────────────
//
// This component wraps all Scene components on the page and handles:
//
//   1. GSAP Initialization — Sets default easing, duration, and
//      ScrollTrigger config on mount.
//
//   2. ScrollTrigger Coordination — After all scenes mount and create
//      their individual ScrollTriggers, this component calls
//      ScrollTrigger.refresh() to ensure all pin positions are
//      calculated correctly (especially important when multiple
//      pins stack vertically).
//
//   3. Scene Navigation Context — Provides a `scrollToScene(id)` function
//      via React Context so any component (e.g., a nav menu) can
//      programmatically scroll to a specific scene.
//
// Usage in page.tsx:
//   <SceneController>
//     <HeroScene />
//     <ProjectsScene />
//     <AboutScene />
//     <ContactScene />
//   </SceneController>
// ──────────────────────────────────────────────────────────

"use client"

import { createContext, useContext, useEffect, useCallback, useState, type ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// ──────────────────────────────────────────────────────────
// Context — allows any component to navigate between scenes
// ──────────────────────────────────────────────────────────

interface SceneControllerContextValue {
  /** Smoothly scroll to a scene by its ID (e.g., "hero", "projects") */
  scrollToScene: (sceneId: string) => void
  /** The ID of the currently active scene (nearest to viewport center) */
  activeScene: string | null
}

const SceneControllerContext = createContext<SceneControllerContextValue>({
  scrollToScene: () => {},
  activeScene: null
})

/**
 * Hook to access scene navigation from any component.
 * Example: const { scrollToScene } = useSceneController()
 *          scrollToScene("contact")
 */
export const useSceneController = () => useContext(SceneControllerContext)

// ──────────────────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────────────────

interface SceneControllerProps {
  children: ReactNode
}

export function SceneController({ children }: SceneControllerProps) {
  // Track which scene is currently most visible
  const [activeScene, setActiveScene] = useState<string | null>(null)

  useEffect(() => {
    // ── GSAP Defaults ──
    // Set global defaults so all GSAP animations in the app
    // use consistent easing and duration unless overridden.
    gsap.defaults({
      ease: "power2.inOut",
      duration: 0.6
    })

    // ── ScrollTrigger Configuration ──
    // autoRefreshEvents: recalculate pin positions when the page
    // becomes visible again or finishes loading (handles tab switching).
    ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    })

    // ── Delayed Refresh ──
    // After a brief delay, refresh all ScrollTriggers.
    // This is necessary because:
    //   1. Each Scene creates its own ScrollTrigger in useEffect
    //   2. React renders all children before running effects
    //   3. We need ALL pins to exist before recalculating positions
    //   4. Lenis also needs time to initialize
    // The 100ms delay ensures everything is mounted and ready.
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)

    // ── Active Scene Tracking ──
    // Check which scene element is closest to the viewport center
    // on every scroll frame. This is lightweight (just reading
    // getBoundingClientRect on a few elements).
    const handleScroll = () => {
      const scenes = document.querySelectorAll("[data-scene]")
      let closest: string | null = null
      let closestDistance = Infinity

      scenes.forEach(scene => {
        const rect = scene.getBoundingClientRect()
        // Distance from element center to viewport center
        const distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2)
        if (distance < closestDistance) {
          closestDistance = distance
          closest = scene.getAttribute("data-scene")
        }
      })

      if (closest !== activeScene) {
        setActiveScene(closest)
      }
    }

    // Use ScrollTrigger's built-in scroll listener (already optimized, RAF-based)
    ScrollTrigger.addEventListener("refresh", handleScroll)
    // Also update on regular scroll
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial check

    return () => {
      clearTimeout(timer)
      ScrollTrigger.removeEventListener("refresh", handleScroll)
      window.removeEventListener("scroll", handleScroll)
      // Kill all ScrollTriggers created by this scene system
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── scrollToScene ──
  // Finds the ScrollTrigger associated with a scene ID and scrolls
  // to its start position. Uses native window.scrollTo with smooth
  // behavior, which Lenis will intercept and smooth out.
  const scrollToScene = useCallback((sceneId: string) => {
    // Find the ScrollTrigger whose trigger element has the matching ID
    const trigger = ScrollTrigger.getAll().find(
      t => (t.trigger as HTMLElement)?.id === sceneId
    )

    if (trigger) {
      // Scroll to the start position of this scene's pin.
      // trigger.start is the scroll position (in pixels) where the pin begins.
      window.scrollTo({
        top: trigger.start,
        behavior: "smooth"
      })
    }
  }, [])

  return (
    <SceneControllerContext.Provider value={{ scrollToScene, activeScene }}>
      {/*
        The scene-controller div is a simple container.
        No special styling needed — each Scene handles its own pinning.
        The total scrollable page height is automatically the sum of
        all pin durations (controlled by each Scene's pinDuration prop).
      */}
      <div className="scene-controller relative">{children}</div>
    </SceneControllerContext.Provider>
  )
}
