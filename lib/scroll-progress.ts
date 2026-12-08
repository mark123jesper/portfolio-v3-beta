/**
 * Page progress, published once for the whole site.
 *
 * Lenis writes the scroll position every frame, and the browser's own scroll
 * events follow it, so this is the same clock the GSAP timelines read — without
 * pulling GSAP into the shared bundle just to drive a one-pixel rule.
 */
let progress = 0
let listening = false
let frame = 0

const listeners = new Set<(value: number) => void>()

const measure = () => {
  frame = 0
  const maximum = document.documentElement.scrollHeight - window.innerHeight
  progress = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0
  listeners.forEach((listener) => listener(progress))
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(measure)
}

export const subscribeProgress = (listener: (value: number) => void) => {
  if (typeof window === 'undefined') return () => {}

  listeners.add(listener)
  if (!listening) {
    listening = true
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  }

  listener(progress)
  schedule()

  return () => {
    listeners.delete(listener)
    if (listeners.size > 0) return

    listening = false
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (frame) cancelAnimationFrame(frame)
    frame = 0
  }
}
