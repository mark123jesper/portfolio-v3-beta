'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import { useLiteMotion } from '@/lib/capability'
import { gsap } from '@/lib/gsap'
import { DISTANCE, SCROLL } from '@/lib/motion'

/**
 * Drifts its contents against the scroll. The horizon behind the hero recedes;
 * without this the portrait is pinned to the document and the opening screen
 * reads as one flat plane sliding past. Moving it the other way at a fraction
 * of the distance gives the hero depth without any layout change.
 */
export default function CounterDrift({
  children,
  className,
  distance = DISTANCE.portrait,
}: {
  children: ReactNode
  className?: string
  distance?: number
}) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useLiteMotion()

  useEffect(() => {
    const host = root.current
    if (!host || reduced) return

    const context = gsap.context(() => {
      gsap.fromTo(
        host,
        { y: distance / 2 },
        {
          y: -distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: host.closest('section') ?? host,
            start: 'top top',
            end: 'bottom top',
            scrub: SCROLL.scrub,
            invalidateOnRefresh: true,
            onToggle: (self) => gsap.set(host, { willChange: self.isActive ? 'transform' : 'auto' }),
          },
        },
      )
    }, host)

    return () => context.revert()
  }, [distance, reduced])

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
