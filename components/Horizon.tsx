'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/**
 * Concentric arcs rising out of the bottom of the hero, with a warm glow
 * behind them — the moon-gate curve from the portrait frame, enlarged until it
 * reads as a horizon. Each arc drifts at its own rate as the hero scrolls away.
 *
 * Rendered as an absolute layer inside the hero, so it belongs to the opening
 * screen and gives way to the outlined section numerals further down.
 */
const ARCS = [
  { r: 1000, drift: -60, className: 'opacity-[0.5] dark:opacity-[0.34]' },
  { r: 780, drift: -110, className: 'opacity-[0.42] dark:opacity-[0.28]' },
  { r: 560, drift: -170, className: 'opacity-[0.34] dark:opacity-[0.22]' },
]

const CY = 1250
const CX = 500

export default function Horizon() {
  const reduce = Boolean(useReducedMotion())
  const { scrollY } = useScroll()

  const glow = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : -24])
  const outer = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : ARCS[0].drift])
  const middle = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : ARCS[1].drift])
  const inner = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : ARCS[2].drift])

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[46vh] bottom-0 overflow-hidden md:top-auto md:h-[78vh]"
    >
      <motion.div
        style={{ y: glow }}
        className="absolute inset-x-0 bottom-0 h-[78vh] bg-[radial-gradient(ellipse_58%_70%_at_50%_100%,rgb(var(--accent)/0.17),transparent_72%)] dark:bg-[radial-gradient(ellipse_58%_70%_at_50%_100%,rgb(var(--accent)/0.13),transparent_72%)]"
      />

      {ARCS.map((arc, index) => (
        <motion.svg
          key={arc.r}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          style={{ y: [outer, middle, inner][index] }}
          className={`absolute inset-0 h-full w-full text-accent ${arc.className} will-change-transform`}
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
        </motion.svg>
      ))}
    </div>
  )
}
