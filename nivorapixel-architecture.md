# NivoraPixel Portfolio: Cinematic Design Architecture

## Executive Summary

A single-page portfolio experience designed as an interactive cinematic journey. The site prioritizes atmospheric storytelling, scroll-choreographed reveals, and refined minimalism with strategic motion design. Every interaction should feel intentional, like frames in a carefully edited film.

---

## 1. High-Level UX Architecture

### Site Flow Philosophy

```
ENTRANCE → IMMERSION → DISCOVERY → CONNECTION
(Hero)      (Projects)    (Process)     (Contact)
```

### Interaction Paradigm

- **Scroll is the narrative engine**: The experience unfolds vertically like a film reel
- **Progressive disclosure**: Information reveals at the perfect moment
- **Atmospheric consistency**: Every section shares the same cinematic DNA
- **Minimal friction**: No navigation needed; story flows naturally

### Core UX Principles

1. **Confidence through restraint**: Less UI, more space, stronger presence
2. **Scroll choreography as storytelling**: Each scroll position triggers deliberate reveals
3. **Magnetic interactions**: Subtle cursor awareness, hover states that respond organically
4. **Emotional pacing**: Fast enough to maintain interest, slow enough to appreciate craft

---

## 2. Section-by-Section Design Breakdown

### 2.1 Hero Section: "The Opening Shot"

**Duration**: 100vh (full viewport)  
**Atmosphere**: Deep space, ambient glow, subtle motion

#### Visual Composition

```
┌─────────────────────────────────────────┐
│                                         │
│         [Ambient particles]             │
│                                         │
│     ╔═══════════════════════╗          │
│     ║    NivoraPixel        ║          │
│     ║  N                    ║          │
│     ╚═══════════════════════╝          │
│                                         │
│      Crafting Digital Experiences       │
│           Worth Remembering             │
│                                         │
│             ↓ scroll                    │
└─────────────────────────────────────────┘
```

#### Animation Sequence (3.5s total)

1. **0.0s**: Page loads, dark screen
2. **0.3s**: Neon frame draws (stroke animation, 1.8s duration, ease-out)
3. **2.1s**: "N" fades in (0.6s fade, slight scale 0.95→1)
4. **2.4s**: "NivoraPixel" appears (letter-by-letter tracking, 0.05s stagger)
5. **3.0s**: Tagline fades up from bottom (0.5s, subtle blur-to-sharp)

#### Technical Details

- **Background**:
  - Base: `hsl(220, 40%, 8%)` (rich navy, not pure black)
  - Radial gradient overlay: `radial-gradient(ellipse at 50% 30%, hsl(190, 85%, 25%) 0%, transparent 60%)`
  - Animated grain texture (CSS filter + animated background-position)
  - Floating light particles (canvas-based, 30-40 particles, slow drift)

- **Logo Treatment**:
  - Frame: 2px neon stroke, `hsl(180, 90%, 50%)` with glow filter
  - Typography: Custom geometric sans (see Typography section)
  - Glow effect: Multiple text-shadows, subtle pulse animation

#### Scroll Behavior (0-100vh)

- **0-50vh**: Static, logo centered
- **50vh-100vh**: Logo begins shrinking (scale 1 → 0.4), moving to top-left
- **75vh-100vh**: Tagline fades out
- **100vh**: Logo locks to `position: fixed; top: 2rem; left: 2rem;`

### 2.2 Projects Section: "The Portfolio Reel"

**Structure**: 4-6 fullscreen vertical panels (each 100vh)  
**Layout**: Alternating left/right compositions

#### Individual Project Card

```
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║  [Large project mockup - 60% width]                       ║
║                                                           ║
║                                        PROJECT TITLE      ║
║                                        Brief description  ║
║                                        showcasing the     ║
║                                        core concept       ║
║                                                           ║
║                                        [View Project →]   ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

#### Scroll Choreography (per project)

**Entry trigger**: When project enters viewport (threshold: 20%)

1. **Image reveal** (0.0s):
   - Starts: `opacity: 0, scale: 1.1, blur: 20px`
   - Animates to: `opacity: 1, scale: 1, blur: 0`
   - Duration: 1.2s, ease-out-expo

2. **Title reveal** (0.3s delay):
   - Slide from `translateY(40px), opacity: 0`
   - Duration: 0.8s, ease-out

3. **Description reveal** (0.5s delay):
   - Same slide pattern, slightly slower (1s)

4. **CTA reveal** (0.7s delay):
   - Fade + subtle scale (0.95 → 1)

#### Hover Interactions

- **Image**: Subtle lift (`translateY(-8px)`, shadow intensifies)
- **CTA Button**: Magnetic pull toward cursor (within 80px radius)
- **Tech Stack Pills**: Fade in below description on hover
  - Pills appear with staggered timing (0.05s each)
  - Soft glow background matching brand cyan

#### 3D Tilt Effect

On scroll through project panel:

- **-50vh to center**: Slight rotation `rotateX(-2deg)`
- **Center**: `rotateX(0deg)` (perfectly flat)
- **Center to +50vh**: `rotateY(2deg)`
- Creates subtle "card flipping" sensation

#### Project Data Structure

```javascript
{
  title: "Ethereal Commerce",
  description: "E-commerce reimagined with atmospheric product storytelling",
  image: "/projects/ethereal-hero.webp",
  tech: ["Next.js", "Framer Motion", "Shopify"],
  year: "2025",
  link: "/case-study/ethereal"
}
```

### 2.3 About/Process Section: "The Manifesto"

**Duration**: 80vh  
**Style**: Text-forward, asymmetric layout

```
┌──────────────────────────────────────────┐
│                                          │
│  We believe in craft                     │
│  over speed.                             │
│                                          │
│              In atmosphere over clutter. │
│                                          │
│  In digital experiences that linger      │
│  long after the browser closes.          │
│                                          │
│         [Our Process]                    │
│         1. Concept                       │
│         2. Choreography                  │
│         3. Craft                         │
│                                          │
└──────────────────────────────────────────┘
```

#### Animation Strategy

- **Text blocks**: Sequential fade-ins (0.2s stagger)
- **Process numbers**: Count-up animation on reveal
- **Background**: Slow gradient shift (3min cycle)

### 2.4 Contact Section: "The Closing Frame"

**Duration**: 100vh  
**Layout**: Centered, minimal

```
┌──────────────────────────────────────────┐
│                                          │
│                                          │
│         Let's Create Something           │
│              Unforgettable               │
│                                          │
│         [hello@nivorapixel.com]          │
│                                          │
│         [Twitter] [Dribbble] [GitHub]    │
│                                          │
│                                          │
└──────────────────────────────────────────┘
```

#### Contact Interaction

- **Email hover**: Text glows, cursor becomes "copy" icon
- **Click**: Email copies, subtle success animation
- **Social icons**: Magnetic hover with icon rotation

---

## 3. Animation Choreography Plan

### Global Animation System

#### Timing Philosophy

- **Entry animations**: 0.8-1.2s (patient reveals)
- **Hover states**: 0.3-0.4s (responsive but not twitchy)
- **Transitions**: 0.6s (smooth, noticeable)
- **Ambient motion**: 8-20s cycles (barely perceptible)

#### Easing Curves

```javascript
const easings = {
  entrance: "cubic-bezier(0.16, 1, 0.3, 1)", // ease-out-expo
  exit: "cubic-bezier(0.7, 0, 0.84, 0)", // ease-in-expo
  standard: "cubic-bezier(0.4, 0, 0.2, 1)", // ease-in-out
  magnetic: "cubic-bezier(0.34, 1.56, 0.64, 1)" // back-out
}
```

### Scroll-Triggered Animation Framework

**Using GSAP ScrollTrigger + Framer Motion hybrid**

#### Pattern 1: Fade-Scale-Blur

```javascript
// For images, large elements
{
  initial: { opacity: 0, scale: 1.1, filter: 'blur(20px)' },
  whileInView: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  transition: { duration: 1.2, ease: 'easeOutExpo' }
}
```

#### Pattern 2: Slide-Fade

```javascript
// For text, smaller elements
{
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' }
}
```

#### Pattern 3: Stagger

```javascript
// For lists, multiple items
{
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    delay: index * 0.1 // Stagger by index
  }
}
```

### Ambient Background Animations

#### Grain Overlay

```css
.grain {
  background-image: url("/grain.png");
  animation: grain 8s steps(10) infinite;
  opacity: 0.03;
  mix-blend-mode: overlay;
}

@keyframes grain {
  0%,
  100% {
    transform: translate(0, 0);
  }
  10% {
    transform: translate(-5%, -10%);
  }
  /* ... 8 more steps */
}
```

#### Gradient Drift

```javascript
// GSAP timeline for background gradient
gsap.to(".hero-bg", {
  backgroundPosition: "150% 150%",
  duration: 120,
  ease: "none",
  repeat: -1,
  yoyo: true
})
```

#### Particle System

- Canvas-based
- 30-40 particles
- Slow random walk (0.1-0.3px/frame)
- Subtle glow (cyan/white)
- Respects prefers-reduced-motion

### Cursor Effects

#### Custom Cursor

- Replaces default cursor with custom element
- Follows mouse with 0.1s delay (smooth trailing)
- Size changes based on hover targets:
  - Default: 8px circle
  - Hovering link: 24px ring
  - Hovering project: Crosshair with "VIEW"

#### Magnetic Buttons

```javascript
// Button pulls toward cursor within radius
const magnetic = (e, element, radius = 80) => {
  const { left, top, width, height } = element.getBoundingClientRect()
  const centerX = left + width / 2
  const centerY = top + height / 2
  const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY)

  if (distance < radius) {
    const strength = 1 - distance / radius
    const pullX = (e.clientX - centerX) * strength * 0.3
    const pullY = (e.clientY - centerY) * strength * 0.3
    gsap.to(element, { x: pullX, y: pullY, duration: 0.3 })
  } else {
    gsap.to(element, { x: 0, y: 0, duration: 0.3 })
  }
}
```

---

## 4. Component Structure

### File Architecture

```
app/
├── layout.tsx (Root layout with providers)
├── page.tsx (Main composition)
├── globals.css (Base styles, CSS variables)
│
components/
├── ui/ (Reusable primitives)
│   ├── MagneticButton.tsx
│   ├── RevealText.tsx
│   └── CustomCursor.tsx
│
├── sections/
│   ├── Hero.tsx
│   ├── ProjectsReel.tsx
│   ├── ProjectCard.tsx
│   ├── About.tsx
│   └── Contact.tsx
│
├── animations/
│   ├── ScrollAnimations.tsx (GSAP setup)
│   ├── ParticleCanvas.tsx
│   ├── GrainOverlay.tsx
│   └── useScrollProgress.ts (Custom hook)
│
└── providers/
    ├── SmoothScrollProvider.tsx (Lenis wrapper)
    └── MotionProvider.tsx (Framer config)

lib/
├── gsap-config.ts (GSAP plugins registration)
├── animation-variants.ts (Reusable Framer variants)
└── constants.ts (Colors, durations, etc.)

public/
├── fonts/ (Custom typefaces)
├── images/
│   ├── projects/
│   └── grain.png
└── ...
```

### Key Component Implementations

#### Hero.tsx

```typescript
'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ParticleCanvas } from '@/components/animations/ParticleCanvas'

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  })

  // Transform logo size/position based on scroll
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.4])
  const logoY = useTransform(scrollYProgress, [0, 0.5, 1], ['0vh', '-10vh', '-40vh'])

  // Logo draw animation on mount
  useEffect(() => {
    const tl = gsap.timeline()

    tl.from('.logo-frame path', {
      drawSVG: '0%',
      duration: 1.8,
      ease: 'expo.out'
    })
    .from('.logo-n', {
      opacity: 0,
      scale: 0.95,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.6')
    .from('.logo-text', {
      letterSpacing: '0.5em',
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.3')
    .from('.tagline', {
      y: 20,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.5,
      ease: 'power2.out'
    })
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      <ParticleCanvas />
      <GrainOverlay />

      <motion.div
        ref={logoRef}
        style={{ scale: logoScale, y: logoY }}
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        {/* Logo SVG and text */}
      </motion.div>
    </section>
  )
}
```

#### ProjectCard.tsx

```typescript
'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { MagneticButton } from '@/components/ui/MagneticButton'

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
      className="relative h-screen flex items-center px-16"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        initial={{ opacity: 0, rotateY: isEven ? -5 : 5 }}
        animate={isInView ? { opacity: 1, rotateY: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`grid grid-cols-2 gap-16 w-full ${isEven ? '' : 'direction-rtl'}`}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
          animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.2, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-4/3 overflow-hidden rounded-lg"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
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
            <MagneticButton href={project.link}>
              View Project →
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </motion.article>
  )
}
```

#### MagneticButton.tsx

```typescript
'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

export function MagneticButton({
  children,
  href
}: {
  children: React.ReactNode
  href: string
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return

    const { left, top, width, height } = buttonRef.current.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY)

    const radius = 80
    if (distance < radius) {
      const strength = 1 - (distance / radius)
      const pullX = (e.clientX - centerX) * strength * 0.3
      const pullY = (e.clientY - centerY) * strength * 0.3

      gsap.to(buttonRef.current, {
        x: pullX,
        y: pullY,
        duration: 0.3,
        ease: 'power2.out'
      })
    }
  }

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    setIsHovered(false)
  }

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="inline-flex items-center gap-2 px-8 py-4 border border-cyan-500/30 rounded-full
                 hover:border-cyan-500/60 transition-colors duration-300
                 backdrop-blur-sm bg-cyan-500/5"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <span className="relative z-10">{children}</span>

      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full bg-linear-to-r from-cyan-500/20 to-blue-500/20"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.a>
  )
}
```

---

## 5. Implementation Strategy

### Phase 1: Foundation (Week 1)

**Goal**: Get the skeleton running with smooth scrolling

1. **Setup Next.js 14+ project** with App Router
   - Configure TypeScript, Tailwind, ESLint
   - Install dependencies: `framer-motion`, `gsap`, `lenis`

2. **Implement smooth scrolling**
   - Set up Lenis provider
   - Configure GSAP ScrollTrigger integration
   - Test scroll performance

3. **Create design system**
   - Define CSS variables in `globals.css`
   - Set up Tailwind theme extensions
   - Create typography scale

4. **Build basic component structure**
   - Stub out all major sections
   - Ensure layout flows correctly
   - No animations yet - just structure

**Deliverable**: Scrollable page with all sections in place

### Phase 2: Visual Identity (Week 2)

**Goal**: Nail the aesthetic before adding motion

1. **Typography & Color**
   - Implement custom font loading
   - Apply color system throughout
   - Refine spacing and hierarchy

2. **Background treatments**
   - Implement grain overlay
   - Create gradient system
   - Add particle canvas (static first)

3. **Project cards layout**
   - Perfect the grid/asymmetry
   - Image aspect ratios and cropping
   - Responsive breakpoints

**Deliverable**: Fully styled static site that looks cinematic

### Phase 3: Motion Choreography (Week 3)

**Goal**: Bring everything to life with scroll animations

1. **Hero sequence**
   - Logo draw animation
   - Entrance timing
   - Scroll-based transforms

2. **Project reveals**
   - Scroll-triggered animations
   - Stagger timing
   - 3D tilt effects

3. **Ambient motion**
   - Particle animation
   - Gradient drifts
   - Grain movement

**Deliverable**: Fully animated experience

### Phase 4: Interactions & Polish (Week 4)

**Goal**: Add delightful micro-interactions

1. **Cursor effects**
   - Custom cursor component
   - Magnetic buttons
   - Hover states

2. **Performance optimization**
   - Lazy load images
   - Defer heavy animations
   - Test on mid-range devices

3. **Accessibility & fallbacks**
   - Respect `prefers-reduced-motion`
   - Keyboard navigation
   - Focus states

**Deliverable**: Production-ready site

### Technical Considerations

#### Smooth Scrolling Implementation

```typescript
// providers/SmoothScrollProvider.tsx
'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
```

#### CSS Variables System

```css
/* globals.css */
:root {
  /* Colors */
  --color-bg-dark: 220 40% 8%;
  --color-bg-darker: 220 45% 5%;
  --color-cyan: 180 90% 50%;
  --color-blue: 210 90% 55%;
  --color-text-primary: 0 0% 98%;
  --color-text-secondary: 0 0% 70%;

  /* Spacing */
  --spacing-section: 8rem;
  --spacing-content: 4rem;

  /* Animation */
  --duration-fast: 0.3s;
  --duration-medium: 0.6s;
  --duration-slow: 1.2s;

  --ease-entrance: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Dark theme base */
body {
  background: hsl(var(--color-bg-dark));
  color: hsl(var(--color-text-primary));
}
```

---

## 6. Performance Optimization Plan

### Critical Performance Metrics

- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **Smooth 60fps scrolling** on mid-range devices

### Optimization Strategies

#### 1. Image Optimization

```typescript
// Next.js Image component with optimization
import Image from 'next/image'

<Image
  src="/projects/hero.webp"
  alt="Project Hero"
  width={1200}
  height={900}
  quality={85}
  loading="lazy" // Lazy load below fold
  placeholder="blur" // Show blur on load
  blurDataURL="data:image/..." // Tiny base64 blur
/>
```

**Image Strategy**:

- Convert all images to WebP
- Generate multiple sizes (400w, 800w, 1200w, 1600w)
- Use `srcset` for responsive images
- Lazy load all non-hero images
- Blur placeholders for smooth reveals

#### 2. Animation Performance

**GPU Acceleration**

```css
.animated-element {
  will-change: transform, opacity;
  transform: translateZ(0); /* Force GPU layer */
}
```

**Deferred Heavy Animations**

- Particle canvas: Only starts after hero animation completes
- Grain overlay: Low-res texture (256x256) tiled
- GSAP animations: Use `invalidateOnRefresh: true` for scroll triggers

**Conditional Rendering**

```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

{!prefersReducedMotion && <ParticleCanvas />}
```

#### 3. Code Splitting & Lazy Loading

```typescript
// Lazy load heavy components
import dynamic from 'next/dynamic'

const ParticleCanvas = dynamic(() => import('@/components/animations/ParticleCanvas'), {
  ssr: false, // Client-only
  loading: () => null
})

const Contact = dynamic(() => import('@/components/sections/Contact'), {
  loading: () => <div className="h-screen" /> // Preserve layout
})
```

#### 4. Font Loading Strategy

```typescript
// app/layout.tsx
import localFont from "next/font/local"

const headingFont = localFont({
  src: "../public/fonts/heading.woff2",
  display: "swap", // Show fallback immediately
  preload: true,
  variable: "--font-heading"
})

const bodyFont = localFont({
  src: "../public/fonts/body.woff2",
  display: "swap",
  preload: true,
  variable: "--font-body"
})
```

**Font Subsetting**:

- Only include necessary glyphs (Latin, numbers, punctuation)
- Use `woff2` format (best compression)
- Self-host fonts (avoid external requests)

#### 5. Bundle Optimization

**Webpack/Next.js Config**

```javascript
// next.config.js
module.exports = {
  compiler: {
    removeConsole: process.env.NODE_ENV === "production"
  },

  experimental: {
    optimizePackageImports: ["framer-motion", "gsap"]
  },

  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920]
  }
}
```

**Tree Shaking**

```typescript
// Import only what you need
import { ScrollTrigger } from "gsap/ScrollTrigger" // ✓
// Not: import gsap from 'gsap/all' // ✗
```

#### 6. Monitoring & Testing

**Performance Budget**

- Total JS: < 150kb gzipped
- Total CSS: < 30kb gzipped
- Total images (above fold): < 500kb
- Fonts: < 100kb

**Testing Tools**

- Lighthouse CI (automated)
- WebPageTest (real-world conditions)
- Chrome DevTools Performance tab
- `@vercel/analytics` for production monitoring

**Device Testing Matrix**

- Desktop: Chrome, Firefox, Safari
- Mobile: iPhone 12, Samsung Galaxy S21 (mid-range)
- Network: Fast 3G, Slow 3G (throttled)

---

## 7. Visual Design System

### Typography

**IMPORTANT NOTE**: While the brief mentioned "Space Grotesk style," this font has become overused in AI-generated designs. Instead, we'll use more distinctive alternatives:

**Primary Recommendation**:

- **Heading**: "Syne" or "Cabinet Grotesk" (geometric, bold, unique character)
- **Body**: "DM Sans" or "Satoshi" (refined, excellent readability)

**Alternative Direction** (if going more editorial):

- **Heading**: "Clash Display" or "Clash Grotesk"
- **Body**: "General Sans" or "Inter Tight"

**Type Scale**

```css
--text-xs: 0.75rem; /* 12px */
--text-sm: 0.875rem; /* 14px */
--text-base: 1rem; /* 16px */
--text-lg: 1.125rem; /* 18px */
--text-xl: 1.5rem; /* 24px */
--text-2xl: 2rem; /* 32px */
--text-3xl: 3rem; /* 48px */
--text-4xl: 4rem; /* 64px */
--text-5xl: 5rem; /* 80px */
```

**Letter Spacing**

- Logo: `0.15em` (wide, commanding)
- Headings: `0.02em` (slightly wide)
- Body: `0.01em` (optimal readability)

### Color Palette

**Base Colors**

```css
:root {
  /* Backgrounds */
  --navy-950: hsl(220, 40%, 8%); /* Main bg */
  --navy-900: hsl(220, 45%, 12%); /* Elevated surfaces */
  --navy-800: hsl(220, 40%, 18%); /* Borders */

  /* Accents */
  --cyan-500: hsl(180, 90%, 50%); /* Primary accent */
  --cyan-400: hsl(180, 85%, 60%); /* Hover state */
  --blue-500: hsl(210, 90%, 55%); /* Secondary */

  /* Text */
  --text-primary: hsl(0, 0%, 98%); /* Bright white */
  --text-secondary: hsl(0, 0%, 70%); /* Muted */
  --text-tertiary: hsl(0, 0%, 50%); /* Subtle */
}
```

**Gradient System**

```css
.gradient-primary {
  background: linear-gradient(135deg, hsl(180, 90%, 50%) 0%, hsl(210, 90%, 55%) 100%);
}

.gradient-ambient {
  background: radial-gradient(ellipse at 50% 30%, hsl(190, 85%, 25%) 0%, transparent 60%);
}

.gradient-glow {
  background: radial-gradient(circle at center, hsl(180, 90%, 50%) 0%, transparent 70%);
}
```

### Shadow & Glow System

```css
/* Subtle depth */
.shadow-sm {
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.3),
    0 1px 3px rgba(0, 0, 0, 0.2);
}

/* Floating elements */
.shadow-lg {
  box-shadow:
    0 10px 25px rgba(0, 0, 0, 0.4),
    0 5px 15px rgba(0, 0, 0, 0.3);
}

/* Neon glow */
.glow-cyan {
  box-shadow:
    0 0 10px rgba(0, 255, 255, 0.3),
    0 0 20px rgba(0, 255, 255, 0.2),
    0 0 30px rgba(0, 255, 255, 0.1);
}

.text-glow-cyan {
  text-shadow:
    0 0 10px rgba(0, 255, 255, 0.5),
    0 0 20px rgba(0, 255, 255, 0.3),
    0 0 30px rgba(0, 255, 255, 0.2);
}
```

---

## 8. Responsive Strategy

### Breakpoint System

```css
/* Mobile-first approach */
--breakpoint-sm: 640px; /* Small tablets */
--breakpoint-md: 768px; /* Tablets */
--breakpoint-lg: 1024px; /* Laptops */
--breakpoint-xl: 1280px; /* Desktops */
--breakpoint-2xl: 1536px; /* Large displays */
```

### Mobile Adaptations

**Hero Section (< 768px)**

- Logo scales to 70% size
- Tagline font size reduced
- Remove particle canvas (performance)
- Simplify background (static gradient)

**Projects Section (< 768px)**

- Stack layout (no alternating sides)
- Image: Full width, aspect ratio 16:9
- Content: Below image
- Reduce animation complexity (fade only, no 3D)

**Typography Scaling**

```css
@media (max-width: 768px) {
  --text-4xl: 2.5rem; /* From 4rem */
  --text-3xl: 2rem; /* From 3rem */
  --text-2xl: 1.5rem; /* From 2rem */
}
```

**Touch Interactions**

- Magnetic buttons: Disabled on touch
- Custom cursor: Hidden on touch
- Hover states: Convert to tap-active states
- Scroll snap: Add snap points for projects

---

## 9. Accessibility Considerations

### Motion Sensitivity

```typescript
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

const variants = prefersReducedMotion
  ? {
      // Simple fade only
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.3 }
    }
  : {
      // Full animation
      initial: { opacity: 0, y: 40, scale: 1.1 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
```

### Keyboard Navigation

- Ensure all interactive elements are focusable
- Clear focus indicators (cyan glow)
- Skip links to main content
- Logical tab order

### Screen Reader Support

```tsx
<section aria-label="Featured Projects">
  <h2 className="sr-only">Our Work</h2>
  {/* Visual content */}
</section>

<button aria-label="View project: Ethereal Commerce">
  View Project →
</button>
```

### Color Contrast

- All text: Minimum 4.5:1 contrast ratio
- Interactive elements: Minimum 3:1
- Use tools like Stark or Axe DevTools to verify

---

## 10. Launch Checklist

### Pre-Launch

- [ ] All animations tested on target devices
- [ ] Images optimized and lazy loaded
- [ ] Fonts loaded with proper fallbacks
- [ ] Accessibility audit passed (Lighthouse, axe)
- [ ] Performance budget met (< 150kb JS)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Mobile testing (iOS, Android)
- [ ] SEO meta tags configured
- [ ] Analytics tracking implemented
- [ ] Error monitoring setup (Sentry)

### Post-Launch

- [ ] Monitor Core Web Vitals
- [ ] Collect user feedback
- [ ] A/B test variations (if needed)
- [ ] Iterate on animation timing based on metrics

---

## Conclusion

This architecture creates a portfolio experience that functions as a cinematic statement piece. Every detail—from the initial logo reveal to the final magnetic CTA—is orchestrated to tell a story about craft, attention to detail, and the transformative power of thoughtful design.

The key is maintaining the delicate balance between **spectacle and substance**, **motion and stillness**, **complexity and clarity**. Each animation serves the narrative; each interaction reinforces the brand values.

The result isn't just a portfolio—it's a memorable digital experience that positions NivoraPixel as masters of their craft.
