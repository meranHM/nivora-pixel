// (GSAP plugins registration)
"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)
}

// Custom easing functions matching the design system
export const easings = {
  entrance: "expo.out", // cubic-bezier(0.16, 1, 0.3, 1)
  exit: "expo.in", // cubic-bezier(0.7, 0, 0.84, 0)
  standard: "power2.inOut", // cubic-bezier(0.4, 0, 0.2, 1)
  magnetic: "back.out(1.7)", // cubic-bezier(0.34, 1.56, 0.64, 1)
  smooth: "power3.out"
}

// Hook to initialize GSAP and ScrollTrigger
export function useGSAP() {
  useEffect(() => {
    // Set defaults
    gsap.defaults({
      ease: easings.standard,
      duration: 0.6
    })

    // Configure ScrollTrigger
    ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    })

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])
}

// Utility to create scroll-triggered animations
export function createScrollTrigger(
  element: gsap.DOMTarget,
  animation: gsap.TweenVars,
  options?: ScrollTrigger.Vars
) {
  return gsap.to(element, {
    ...animation,
    scrollTrigger: {
      trigger: element,
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
      ...options
    }
  })
}

// Utility for staggered animations
export function createStaggerAnimation(
  elements: gsap.DOMTarget,
  animation: gsap.TweenVars,
  stagger: number = 0.1
) {
  return gsap.from(elements, {
    ...animation,
    stagger: stagger
  })
}

// Magnetic button effect
export function createMagneticEffect(
  button: HTMLElement,
  strength: number = 0.3,
  radius: number = 80
) {
  const handleMouseMove = (e: MouseEvent) => {
    const { left, top, width, height } = button.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY)

    if (distance < radius) {
      const pullStrength = 1 - distance / radius
      const pullX = (e.clientX - centerX) * pullStrength * strength
      const pullY = (e.clientY - centerY) * pullStrength * strength

      gsap.to(button, {
        x: pullX,
        y: pullY,
        duration: 0.3,
        ease: easings.magnetic
      })
    } else {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)"
      })
    }
  }

  const handleMouseLeave = () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    })
  }

  return { handleMouseMove, handleMouseLeave }
}
