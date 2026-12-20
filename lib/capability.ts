import { useEffect, useState } from 'react'

import { useMotionPreference } from '@/lib/motion'

type NavigatorWithHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string }
  deviceMemory?: number
}

const MOTION_PARAM = 'motion'

/**
 * `?motion=lite` and `?motion=full` force one path regardless of what the device
 * reports, so the still version can be looked at on a desktop and the moving one
 * on a phone. It is a query parameter rather than a setting because it only has
 * to last as long as the link that was followed.
 */
export const motionOverride = (): 'lite' | 'full' | null => {
  if (typeof window === 'undefined') return null

  const value = new URLSearchParams(window.location.search).get(MOTION_PARAM)
  return value === 'lite' || value === 'full' ? value : null
}

/**
 * Readers who have asked their device or their connection not to spend much:
 * Data Saver on, or a phone that reports very little memory. They still get a
 * working page, just without the decorative work — the hero plate holds still,
 * the layers are not scrubbed and the marquee does not answer the scroll.
 */
export const prefersLiteMotion = () => {
  if (typeof navigator === 'undefined') return false

  const override = motionOverride()
  if (override) return override === 'lite'

  const nav = navigator as NavigatorWithHints
  if (nav.connection?.saveData) return true
  if (nav.connection?.effectiveType === 'slow-2g') return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return true

  return false
}

/** Whether this browser can run the WebGL scene at all. */
export const supportsWebGL = () => {
  if (typeof window === 'undefined') return false

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    // Free the context immediately; asking for one is not free on a phone.
    const lose = (context as WebGLRenderingContext | null)?.getExtension('WEBGL_lose_context')
    lose?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}

/** Reduced motion or a constrained device: the same "no decorative motion" path. */
export const useLiteMotion = () => {
  const reduced = useMotionPreference()
  // One render after mount reads the query override again. The server cannot
  // see `?motion=`, and hydration alone does not re-run the component, so
  // without this the lite link had no effect until something else re-rendered.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  // Read on every render rather than once: a client-side navigation changes the
  // query string, and the override has to follow it.
  return (ready && prefersLiteMotion()) || reduced
}
