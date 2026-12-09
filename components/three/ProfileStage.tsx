'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

import ProfilePlate from '@/components/ProfilePlate'
import { supportsWebGL, useLiteMotion } from '@/lib/capability'

const Scene = dynamic(() => import('./ProfileScene'), { ssr: false })

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
}

/**
 * The hero portrait: the still plate, upgraded to the turning scene where the
 * device can afford it.
 *
 * The plate is what paints first — it is 72 kB, it is in the initial HTML, and
 * it is the frame the scene shows at rest, so the upgrade is a swap between two
 * pictures of the same object rather than a blank box filling in. The scene is
 * fetched only when the hero is near the screen, after the page has loaded, and
 * in an idle slice; never where the reader asked for less motion, where the
 * connection is metered, or where there is no WebGL to run it on.
 */
export default function ProfileStage() {
  const still = useLiteMotion()
  const host = useRef<HTMLDivElement>(null)
  const [allowed, setAllowed] = useState(false)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (still || !supportsWebGL()) return

    const element = host.current
    if (!element) return

    let cancelled = false
    let armed = false

    const arm = () => {
      if (cancelled || !armed) return
      const idle = (window as IdleWindow).requestIdleCallback
      if (idle) {
        idle(() => setAllowed(true), { timeout: 2000 })
        return
      }
      window.setTimeout(() => setAllowed(true), 400)
    }

    const onVisible = () => {
      if (armed) return
      armed = true
      if (document.readyState === 'complete') arm()
      else window.addEventListener('load', arm, { once: true })
    }

    if (typeof IntersectionObserver === 'undefined') {
      onVisible()
      return () => {
        cancelled = true
        window.removeEventListener('load', arm)
      }
    }

    // A reader who lands on a section further down should not pay for a scene
    // they may never scroll back to.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        onVisible()
      },
      { rootMargin: '200px' },
    )
    observer.observe(element)

    return () => {
      cancelled = true
      observer.disconnect()
      window.removeEventListener('load', arm)
    }
  }, [still])

  return (
    <div ref={host} className="absolute inset-0">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${live ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      >
        <ProfilePlate />
      </div>
      {allowed && <Scene onLive={() => setLive(true)} />}
    </div>
  )
}
