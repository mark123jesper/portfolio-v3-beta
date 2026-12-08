'use client'

import { useEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'
import { SCROLL, useMotionPreference } from '@/lib/motion'

/**
 * Concentric arcs rising out of the bottom of the hero, with a warm glow
 * behind them — the moon-gate curve from the portrait frame, enlarged until it
 * reads as a horizon.
 *
 * The scroll work is one scrubbed GSAP timeline: the three arcs rise at
 * different rates and open outwards while the glow lifts and the whole layer
 * recedes, so the horizon behaves like a backdrop moving past a camera rather
 * than a picture sliding up. Transform and opacity only, so the browser never
 * re-lays-out the hero while you scroll.
 *
 * Rendered as an absolute layer inside the hero, so it belongs to the opening
 * screen and gives way to the outlined section numerals further down.
 */
const ARCS = [
  { r: 1000, drift: -60, scale: 1.05, className: 'opacity-[0.5] dark:opacity-[0.34]' },
  { r: 780, drift: -120, scale: 1.08, className: 'opacity-[0.42] dark:opacity-[0.28]' },
  { r: 560, drift: -190, scale: 1.12, className: 'opacity-[0.34] dark:opacity-[0.22]' },
]

const CY = 1250
const CX = 500

export default function Horizon() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useMotionPreference()

  useEffect(() => {
    const host = root.current
    if (!host || reduced) return

    const context = gsap.context(() => {
      const hero = host.closest('section')
      const arcs = gsap.utils.toArray<SVGSVGElement>('[data-arc]', host)
      const glow = host.querySelector('[data-glow]')
      const layers = [glow, ...arcs].filter((layer): layer is Element => layer !== null)
      const promote = (isActive: boolean) => gsap.set(layers, { willChange: isActive ? 'transform' : 'auto' })

      const timeline = gsap.timeline({
        // GSAP's own default is half a second; every tween here is one whole
        // unit of the timeline, so the drift runs the full height of the hero
        // instead of finishing at its halfway mark.
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: hero ?? host,
          start: 'top top',
          end: 'bottom top',
          scrub: SCROLL.scrub,
          invalidateOnRefresh: true,
          // Promote the layers only while the hero is the thing on screen;
          // keeping four full-size SVG layers composited for the whole session
          // costs memory on a phone long after the hero is gone. onRefresh
          // covers the initial state, onToggle every crossing after it.
          onToggle: (self) => promote(self.isActive),
          onRefresh: (self) => promote(self.isActive),
        },
      })

      if (glow) timeline.to(glow, { y: -30, opacity: 0.7 }, 0)

      arcs.forEach((arc, index) => {
        const { drift, scale } = ARCS[index]
        timeline.to(arc, { y: drift, scale, transformOrigin: '50% 100%' }, 0)
      })

      // Let the horizon fall back as the hero's copy takes over the screen,
      // starting after the first half of the travel so it is still legible
      // while the headline is on screen.
      timeline.to(host, { opacity: 0.35, duration: 0.45 }, 0.55)
    }, host)

    return () => context.revert()
  }, [reduced])

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[46vh] bottom-0 overflow-hidden md:top-auto md:h-[78vh]"
    >
      <div
        data-glow
        className="absolute inset-x-0 bottom-0 h-[78vh] bg-[radial-gradient(ellipse_58%_70%_at_50%_100%,rgb(var(--accent)/0.17),transparent_72%)] dark:bg-[radial-gradient(ellipse_58%_70%_at_50%_100%,rgb(var(--accent)/0.13),transparent_72%)]"
      />

      {ARCS.map((arc) => (
        <svg
          key={arc.r}
          data-arc
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className={`absolute inset-0 h-full w-full text-accent ${arc.className}`}
        >
          <circle
            cx={CX}
            cy={CY}
            r={arc.r}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ))}
    </div>
  )
}
