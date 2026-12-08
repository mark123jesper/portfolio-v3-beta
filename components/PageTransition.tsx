'use client'

import { useRouter } from 'next/router'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

import { viewTransitionActive } from '@/lib/view-transition'

/**
 * Whether this session has already rendered a page. Module scope on purpose:
 * it resets on a hard load (where the document itself is the transition) and
 * survives client-side navigation (where the change needs one).
 */
let hasNavigated = false

/**
 * Route changes used to be a hard cut. The incoming page now fades in.
 *
 * It is a CSS animation rather than a framer-motion one: the transition runs on
 * the compositor, costs no extra payload in `_app`, and the global reduced
 * motion rule already collapses it to nothing. Enter-only, because an exit
 * animation would have to keep the old page mounted and would fight the
 * router's scroll reset.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const { asPath } = useRouter()

  useEffect(() => {
    hasNavigated = true
  }, [asPath])

  // A view transition already owns the change; a second fade over it reads as
  // a stutter rather than an entrance.
  const animate = hasNavigated && !viewTransitionActive()

  return (
    <div key={asPath} className={animate ? 'page-enter' : undefined}>
      {children}
    </div>
  )
}
