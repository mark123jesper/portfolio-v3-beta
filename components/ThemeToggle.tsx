'use client'

import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTheme } from 'next-themes'

import { DURATION, EASE_OUT as EASE } from '@/lib/motion'
import { startViewTransition, supportsViewTransition } from '@/lib/view-transition'

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => setMounted(true), [])

  // The server cannot know the stored theme, so the first client render keeps
  // the server's label and the mounted state switches it to the real one.
  const isDark = mounted && resolvedTheme === 'dark'

  // A palette change repaints the whole page, so it is crossfaded rather than
  // flashed. Browsers without view transitions, and reduced motion, switch.
  const toggle = () => {
    const next = isDark ? 'light' : 'dark'

    if (reduce || !supportsViewTransition()) {
      setTheme(next)
      return
    }

    // No frame wait inside the callback. The browser holds the old snapshot and
    // suspends rendering until the callback settles, so a requestAnimationFrame
    // there never fires and the page stays frozen on the previous palette.
    // flushSync commits the class (and its effect) before the new snapshot is
    // taken, which is all the transition needs.
    void startViewTransition(() => {
      flushSync(() => setTheme(next))
    })
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={{ duration: DURATION.fast, ease: EASE }}
      className="group grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <span className="relative h-4 w-4" aria-hidden>
        <AnimatePresence initial={false}>
          {mounted && (
            <motion.span
              key={isDark ? 'sun' : 'moon'}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: isDark ? -90 : 90, scale: 0.55 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: isDark ? 90 : -90, scale: 0.55 }}
              transition={{ duration: DURATION.base, ease: EASE }}
            >
              {isDark ? (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.4" />
                  <path
                    d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  )
}
