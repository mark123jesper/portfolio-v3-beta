'use client'

import { useEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'
import { SCROLL, useMotionPreference } from '@/lib/motion'

/**
 * The section index, drawn at display size in outline and set behind the
 * section it numbers. It drifts against the scroll while a bronze rule beside
 * it stretches from a stub to full height as the section comes into view.
 *
 * Both are scrubbed by one ScrollTrigger over the section's own travel, and
 * both are transforms, so the numeral costs nothing until it is on screen.
 */
export default function SectionNumeral({ value }: { value: string }) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useMotionPreference()

  useEffect(() => {
    const host = root.current
    if (!host || reduced) return

    const context = gsap.context(() => {
      const glyph = host.querySelector('[data-glyph]')
      const rule = host.querySelector('[data-rule]')
      const marks = [glyph, rule].filter((mark): mark is Element => mark !== null)
      const promote = (isActive: boolean) => gsap.set(marks, { willChange: isActive ? 'transform' : 'auto' })

      const timeline = gsap.timeline({
        // One unit of the timeline is the section's whole travel (GSAP would
        // otherwise default to half a second and finish halfway through).
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: host,
          start: 'top bottom',
          end: 'bottom top',
          scrub: SCROLL.scrub,
          invalidateOnRefresh: true,
          // A section's numeral is only composited while that section is in
          // play, rather than for the whole page.
          onToggle: (self) => promote(self.isActive),
          onRefresh: (self) => promote(self.isActive),
        },
      })

      if (glyph) timeline.fromTo(glyph, { y: 56 }, { y: -56 }, 0)
      // The rule finishes earlier than the drift, so it is at full height by
      // the time the section is centred rather than only as it leaves.
      if (rule) timeline.fromTo(rule, { scaleY: 0.12 }, { scaleY: 1, duration: 0.7, ease: 'power1.out' }, 0)
    }, host)

    return () => context.revert()
  }, [reduced])

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-y-0 right-0 flex items-start justify-end gap-3 pt-14 md:gap-6 md:pt-20">
        <span
          data-rule
          className="mt-4 h-[30vh] w-px origin-top bg-accent/30 md:mt-6 md:h-[36vh]"
        />
        <span
          data-glyph
          className="select-none pr-2 font-display text-[clamp(8rem,40vw,17rem)] font-light leading-[0.78] tracking-[-0.05em] md:pr-0"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px rgb(var(--accent) / 0.28)',
          }}
        >
          {value}
        </span>
      </div>
    </div>
  )
}
