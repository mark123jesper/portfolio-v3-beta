'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'

/** Only a tenth of visits report, so one slow phone does not skew a week. */
const SAMPLE = 0.1
/** Below ~42 fps on the first scroll is worth knowing about. */
const SLOW_FRAME_MS = 24
const MAX_FRAMES = 120

/**
 * Field measurement for the scroll work.
 *
 * The dev probe only helps whoever has the console open. This samples the first
 * scroll of a small share of real visits and reports one event when the frames
 * there are slow, which is the only way to know whether the scrub holds up on
 * mid-range phones. It sends nothing at all when the scroll is smooth.
 */
export default function FieldMotion() {
  useEffect(() => {
    if (Math.random() > SAMPLE) return
    if (!('requestAnimationFrame' in window)) return

    let frame = 0
    let last = 0
    let started = false
    const deltas: number[] = []

    const cancel = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      window.removeEventListener('scroll', start)
    }

    const tick = (now: number) => {
      if (last) deltas.push(now - last)
      last = now

      if (deltas.length < MAX_FRAMES) {
        frame = requestAnimationFrame(tick)
        return
      }

      cancel()
      const sorted = [...deltas].sort((a, b) => a - b)
      const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))]

      if (sorted.length >= 45 && p95 > SLOW_FRAME_MS) {
        track('motion-slow', {
          p95: Math.round(p95),
          worst: Math.round(sorted[sorted.length - 1]),
          frames: sorted.length,
          width: window.innerWidth,
        })
      }
    }

    function start() {
      if (started) return
      started = true
      window.removeEventListener('scroll', start)
      last = 0
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', start, { passive: true, once: true })

    return cancel
  }, [])

  return null
}
