// ──────────────────────────────────────────────────────────
// Framer Motion Variants — Reusable animation presets
// ──────────────────────────────────────────────────────────
//
// NOTE: The viewport-triggered variants below (fadeSlideUp, fadeScaleBlur,
// fade, scaleIn, staggerContainer, staggerItem, viewportConfig, tiltEffect)
// were used with Framer Motion's `whileInView` in the original scroll system.
//
// With the cinematic scene system, scroll-driven animations are now handled
// by GSAP ScrollTrigger (via the Scene component's progress values).
// These variants are no longer used on the main page but are kept here
// for potential use on other pages (e.g., blog, case studies).
//
// STILL ACTIVE: hoverScale, magneticHover — used for Framer Motion
// hover/tap interactions which remain throughout the scene system.
// ──────────────────────────────────────────────────────────

import { Variants } from "framer-motion"

// @deprecated — Replaced by Scene entryProgress-driven inline styles
export const fadeSlideUp: Variants = {
  initial: {
    opacity: 0,
    y: 40
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] // expo.out
    }
  }
}

// @deprecated — Replaced by Scene entryProgress-driven inline styles
export const fadeScaleBlur: Variants = {
  initial: {
    opacity: 0,
    scale: 1.1,
    filter: "blur(20px)"
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1]
    }
  }
}

// @deprecated — Replaced by Scene entryProgress-driven inline styles
export const fade: Variants = {
  initial: {
    opacity: 0
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

// @deprecated — Replaced by Scene entryProgress-driven inline styles
export const scaleIn: Variants = {
  initial: {
    opacity: 0,
    scale: 0.95
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1] // back.out
    }
  }
}

// @deprecated — Replaced by Scene entryProgress staggered calculations
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// @deprecated — Replaced by Scene entryProgress staggered calculations
export const staggerItem: Variants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  }
}

// Letter-by-letter animation for text
export const letterAnimation = {
  initial: {
    opacity: 0,
    x: -10
  },
  animate: {
    opacity: 1,
    x: 0
  }
}

// @deprecated — Sections are now pinned (always in viewport), no longer needed
export const viewportConfig = {
  once: true,
  amount: 0.2, // Trigger when 20% of element is visible
  margin: "-10% 0px -10% 0px"
}

// Hover scale
export const hoverScale = {
  scale: 1.05,
  transition: {
    duration: 0.3,
    ease: [0.4, 0, 0.2, 1]
  }
}

// Magnetic button animation
export const magneticHover = {
  scale: 1.05,
  transition: {
    duration: 0.3,
    ease: [0.34, 1.56, 0.64, 1]
  }
}

// @deprecated — Project cards now use crossfade system via ProjectSlide
export const tiltEffect = (direction: "left" | "right") => ({
  initial: {
    opacity: 0,
    rotateY: direction === "left" ? -5 : 5,
    scale: 0.95
  },
  whileInView: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1]
    }
  },
  viewport: viewportConfig
})
