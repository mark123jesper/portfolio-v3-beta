import { useMemo } from 'react'

import { useMotionPreference } from '@/lib/motion'

type NavigatorWithHints = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string }
  deviceMemory?: number
}

/**
 * Readers who have asked their device or their connection not to spend much:
 * Data Saver on, or a phone that reports very little memory. They still get a
 * working page, just without the decorative work — the hero plate holds still,
 * the layers are not scrubbed and the marquee does not answer the scroll.
 */
export const prefersLiteMotion = () => {
  if (typeof navigator === 'undefined') return false

  const nav = navigator as NavigatorWithHints
  if (nav.connection?.saveData) return true
  if (nav.connection?.effectiveType === 'slow-2g') return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return true

  return false
}

/** Reduced motion or a constrained device: the same "no decorative motion" path. */
export const useLiteMotion = () => {
  const reduced = useMotionPreference()
  return useMemo(prefersLiteMotion, []) || reduced
}
