'use client'

import { useEffect } from 'react'

const WINDOW_MS = 3000

/**
 * Development only: logs frame rate, worst frame and long tasks every three
 * seconds, so a change to the scroll work can be checked with numbers instead
 * of a feeling. Mounted from `_app` in development only.
 */
export default function DevFrameProbe() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return

    let frame = 0
    let last = performance.now()
    let windowStart = last
    let frames = 0
    let worst = 0
    let longTasks = 0

    const observer =
      typeof PerformanceObserver !== 'undefined'
        ? new PerformanceObserver((list) => {
            longTasks += list.getEntries().length
          })
        : null

    try {
      observer?.observe({ type: 'longtask', buffered: true })
    } catch {
      // Not every browser exposes long tasks; the frame readout still works.
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)

      const delta = now - last
      last = now
      frames += 1
      if (delta > worst) worst = delta

      const span = now - windowStart
      if (span < WINDOW_MS) return

      const fps = Math.round((frames * 1000) / span)
      console.info(`[frames] ${fps} fps · worst ${Math.round(worst)} ms · ${longTasks} long task(s)`)

      windowStart = now
      frames = 0
      worst = 0
      longTasks = 0
    }

    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [])

  return null
}
