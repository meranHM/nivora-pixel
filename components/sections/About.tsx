// ──────────────────────────────────────────────────────────
// AboutScene — Philosophy & Process reveal
// ──────────────────────────────────────────────────────────
//
// A two-column layout showing the studio's philosophy (left)
// and process steps (right). In the scene system, content is
// revealed via staggered scroll-driven entry animations instead
// of Framer Motion's whileInView.
//
// Scene configuration:
//   - pinDuration: "200%" (2x viewport of scroll while pinned)
//   - entryDuration: 0.25 (25% of scroll = generous staggered reveal)
//   - exitDuration: 0.15 (15% of scroll = fade out + drift up)
//
// Entry animation (staggered cascade):
//   As entryProgress goes from 0 → 1, elements appear in sequence:
//     0.00 → 0.10: "Philosophy" label fades in
//     0.10 → 0.25: Manifesto line 1 slides up + fades in
//     0.25 → 0.40: Manifesto line 2
//     0.40 → 0.55: Manifesto line 3
//     0.50 → 0.65: Description paragraph
//     0.55 → 0.65: "Our Process" label
//     0.60 → 0.75: Process step 1
//     0.70 → 0.85: Process step 2
//     0.80 → 0.95: Process step 3
//
// Exit animation:
//   Everything fades out uniformly + drifts upward 30px.
// ──────────────────────────────────────────────────────────

"use client"

import { clamp } from "@/lib/gsap-config"
import { Scene } from "@/components/animations/ScrollAnimation"

export function AboutScene() {
  // Process steps data — the three stages of the studio's workflow
  const processSteps = [
    {
      number: "01",
      title: "Concept",
      description:
        "We start by understanding your vision, audience, and goals to craft a strategic foundation."
    },
    {
      number: "02",
      title: "Choreography",
      description:
        "Every interaction is designed with intention—mapping user journeys and scroll narratives."
    },
    {
      number: "03",
      title: "Craft",
      description:
        "Meticulous execution brings the vision to life with precision, performance, and polish."
    }
  ]

  return (
    <Scene
      id="about"
      pinDuration="200%" // 2x viewport of scroll while pinned
      entryDuration={0.25} // 25% of scroll for staggered content reveal
      exitDuration={0.15} // 15% of scroll for fade out
      bgClass="bg-navy-950"
    >
      {({ entryProgress, exitProgress, phase }) => {
        // ── Exit animation values ──
        // During exit, everything fades and drifts upward uniformly
        const exitOpacity = phase === "exit" ? 1 - exitProgress : 1
        const exitY = phase === "exit" ? exitProgress * -30 : 0 // Drift up 30px

        // ── Entry animation helper ──
        // Each element has a start/end range within entryProgress.
        // This function computes a 0→1 progress for any given range.
        // "start" is when the element begins appearing, "duration" is
        // how long (in entryProgress fraction) it takes to fully appear.
        const elementProgress = (start: number, duration: number) =>
          clamp((entryProgress - start) / duration, 0, 1)

        // ── Pre-compute entry progress for each element ──
        // These values go from 0 (invisible) to 1 (fully visible)
        const philosophyLabel = elementProgress(0.0, 0.1)
        const line1 = elementProgress(0.1, 0.15)
        const line2 = elementProgress(0.25, 0.15)
        const line3 = elementProgress(0.4, 0.15)
        const descriptionP = elementProgress(0.5, 0.15)
        const processLabel = elementProgress(0.55, 0.1)
        // Process steps stagger: each starts 0.1 later
        const stepProgresses = processSteps.map((_, i) => elementProgress(0.6 + i * 0.1, 0.15))

        return (
          <div
            className="relative h-full w-full flex items-center px-8 md:px-16 py-32"
            style={{
              // Apply exit transform to the entire section
              opacity: exitOpacity,
              transform: `translateY(${exitY}px)`
            }}
          >
            {/* Background gradient — subtle depth effect */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-900/5 to-transparent opacity-50" />

            <div className="max-w-7xl mx-auto w-full relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                {/* ═══════════════════════════════════════════
                    LEFT COLUMN: Philosophy / Manifesto
                    ═══════════════════════════════════════════ */}
                <div className="space-y-8">
                  {/* "Philosophy" label — first element to appear */}
                  <span
                    className="text-sm text-cyan-400 font-mono tracking-wider uppercase block"
                    style={{
                      opacity: philosophyLabel,
                      transform: `translateX(${(1 - philosophyLabel) * -20}px)` // Slides in from left
                    }}
                  >
                    Philosophy
                  </span>

                  {/* Manifesto lines — staggered slide-up reveal */}
                  <div className="space-y-6 text-2xl md:text-3xl lg:text-4xl font-light text-white leading-relaxed">
                    {/* Line 1 */}
                    <p
                      style={{
                        opacity: line1,
                        transform: `translateY(${(1 - line1) * 40}px)` // Slides up 40px
                      }}
                    >
                      We believe in{" "}
                      <span className="text-cyan-400 font-medium">craft over speed</span>.
                    </p>

                    {/* Line 2 — right-aligned for visual rhythm */}
                    <p
                      className="text-right"
                      style={{
                        opacity: line2,
                        transform: `translateY(${(1 - line2) * 40}px)`
                      }}
                    >
                      In{" "}
                      <span className="text-cyan-400 font-medium">atmosphere over clutter</span>.
                    </p>

                    {/* Line 3 */}
                    <p
                      style={{
                        opacity: line3,
                        transform: `translateY(${(1 - line3) * 40}px)`
                      }}
                    >
                      In digital experiences that{" "}
                      <span className="text-cyan-400 font-medium">linger</span> long after the
                      browser closes.
                    </p>
                  </div>

                  {/* Description paragraph — appears after manifesto */}
                  <p
                    className="text-lg text-gray-400 leading-relaxed pt-8"
                    style={{
                      opacity: descriptionP,
                      transform: `translateY(${(1 - descriptionP) * 20}px)`
                    }}
                  >
                    Every project is an opportunity to push boundaries, challenge conventions, and
                    create something that doesn&apos;t just function—but resonates.
                  </p>
                </div>

                {/* ═══════════════════════════════════════════
                    RIGHT COLUMN: Process Steps
                    ═══════════════════════════════════════════ */}
                <div className="space-y-8">
                  {/* "Our Process" label */}
                  <span
                    className="text-sm text-cyan-400 font-mono tracking-wider uppercase block"
                    style={{
                      opacity: processLabel,
                      transform: `translateX(${(1 - processLabel) * -20}px)`
                    }}
                  >
                    Our Process
                  </span>

                  {/* Process steps — each slides in from left with stagger */}
                  <div className="space-y-8">
                    {processSteps.map((step, index) => {
                      const stepP = stepProgresses[index]
                      return (
                        <div
                          key={index}
                          className="group relative border-l-2 border-cyan-500/20 pl-8 pb-8 last:pb-0
                                     hover:border-cyan-500/40 transition-colors duration-300"
                          style={{
                            opacity: stepP,
                            transform: `translateX(${(1 - stepP) * -40}px)` // Slides in from left
                          }}
                        >
                          {/* Timeline dot — scales in with a bounce effect.
                              Uses CSS scale so it only appears once the step is visible enough. */}
                          <div
                            className="absolute -left-2.25 top-0 w-4 h-4 bg-cyan-500 rounded-full
                                       group-hover:scale-125 transition-transform duration-300"
                            style={{
                              // Scale from 0 → 1 with a slight overshoot via clamp
                              transform: `scale(${clamp(stepP * 1.2, 0, 1)})`
                            }}
                          />

                          <div className="space-y-3">
                            <div className="flex items-center gap-4">
                              <span className="text-sm font-mono text-cyan-400">{step.number}</span>
                              <h3 className="text-2xl md:text-3xl font-bold text-white">
                                {step.title}
                              </h3>
                            </div>
                            <p className="text-gray-400 leading-relaxed">{step.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      }}
    </Scene>
  )
}
