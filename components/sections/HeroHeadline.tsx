'use client'

import { useReducedMotion } from 'framer-motion'
import { Fragment, useEffect, useLayoutEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'

const words = [
  { text: 'Front-end', accent: false },
  { text: 'developer', accent: false },
  { text: 'in', accent: false },
  { text: 'Ontario,', accent: true },
  { text: 'Canada.', accent: false },
]

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function HeroHeadline() {
  const root = useRef<HTMLHeadingElement>(null)
  const reduceMotion = useReducedMotion()

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduceMotion) return

    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-word]',
        { yPercent: 118 },
        { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.12 },
      )
    }, root)

    return () => context.revert()
  }, [reduceMotion])

  return (
    <h1
      ref={root}
      className="font-display text-[clamp(2.55rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-ink"
    >
      {words.map((word) => (
        <Fragment key={word.text}>
          <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <span data-word className={`inline-block ${word.accent ? 'text-accent' : ''}`}>
              {word.text}
            </span>
          </span>{' '}
        </Fragment>
      ))}
    </h1>
  )
}
