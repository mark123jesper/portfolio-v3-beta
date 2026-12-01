'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * The section index, drawn at display size in outline and set behind the
 * section it numbers. It drifts against the scroll while a bronze rule beside
 * it stretches from a stub to full height as the section comes into view.
 */
export default function SectionNumeral({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = Boolean(useReducedMotion())
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const drift = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 56, reduce ? 0 : -56])
  const grow = useTransform(scrollYProgress, [0, 0.6], [reduce ? 1 : 0.12, 1])

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ y: drift }}
        className="absolute inset-y-0 right-0 flex items-start justify-end gap-3 pt-14 md:gap-6 md:pt-20"
      >
        <motion.span
          style={{ scaleY: grow }}
          className="mt-4 h-[30vh] w-px origin-top bg-accent/30 md:mt-6 md:h-[36vh]"
        />
        <span
          className="select-none pr-2 font-display text-[clamp(8rem,40vw,17rem)] font-light leading-[0.78] tracking-[-0.05em] md:pr-0"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px rgb(var(--accent) / 0.28)',
          }}
        >
          {value}
        </span>
      </motion.div>
    </div>
  )
}
