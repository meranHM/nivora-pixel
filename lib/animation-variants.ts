// (Reusable Framer variants)
import { Variants } from "framer-motion"

// Fade and slide from bottom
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

// Fade, scale, and blur (for images)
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

// Simple fade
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

// Scale with fade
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

// Stagger children animations
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// For use with staggerContainer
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

// Viewport animation configuration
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

// 3D tilt effect for project cards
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
