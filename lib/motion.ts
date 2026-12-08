import { useSyncExternalStore } from 'react'

/**
 * The site's motion vocabulary: one set of curves, durations and distances
 * shared by framer-motion, GSAP and the stylesheet, so tuning the feel happens
 * in one place instead of five.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const DURATION = {
  fast: 0.18,
  base: 0.35,
  enter: 0.32,
  reveal: 0.75,
  word: 0.9,
} as const

export const DISTANCE = {
  reveal: 26,
  /** The hero portrait's counter-drift, in pixels across the hero's travel. */
  portrait: 44,
} as const

export const SCROLL = {
  /** Lenis's easing window, in seconds. Anchors take the same curve. */
  duration: 1.1,
  /** How far behind the scroll the scrubbed timelines trail. */
  scrub: 0.6,
} as const

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION).matches

const subscribe = (onChange: () => void) => {
  if (typeof window === 'undefined') return () => {}

  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/**
 * The reader's motion preference, kept live. framer-motion has its own version
 * of this; the GSAP timelines, Lenis and the scene read it here so that a
 * change made while the page is open reaches them too, rather than waiting for
 * a reload.
 */
export const useMotionPreference = () =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => false)
