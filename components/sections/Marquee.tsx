'use client'

import { useEffect, useRef } from 'react'

import { useLiteMotion } from '@/lib/capability'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { marqueeWords } from '@/lib/site'
import { useViewportActive } from '@/lib/useViewport'

export default function Marquee() {
  const { ref: root, active } = useViewportActive<HTMLDivElement>()
  const loopRef = useRef<gsap.core.Tween | null>(null)
  const reduced = useLiteMotion()

  useEffect(() => {
    const element = root.current
    const track = element?.querySelector<HTMLElement>('[data-track]')
    if (!element || !track || reduced) return

    const loop = gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
    loop.pause()
    loopRef.current = loop

    // The strip answers the scroll: faster with speed, backwards on the way up,
    // and a couple of degrees of skew that settles with it. All transforms, so
    // nothing here can trigger a re-layout while the page is moving.
    const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power2.out' })

    // One timer that re-arms itself, rather than a clear/set pair allocated on
    // every scroll tick just to learn that scrolling is still going on.
    let settle = 0
    let settleAt = 0
    const rest = () => {
      settle = 0
      if (performance.now() < settleAt) {
        settle = window.setTimeout(rest, 60)
        return
      }
      loop.timeScale(1)
      skew(0)
    }

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const velocity = self.getVelocity()
        const speed = gsap.utils.clamp(1, 3.5, 1 + Math.abs(velocity) / 900)
        loop.timeScale(velocity < 0 ? -Math.min(2, speed) : speed)
        skew(gsap.utils.clamp(-3, 3, velocity / 900))
        settleAt = performance.now() + 160
        if (!settle) settle = window.setTimeout(rest, 160)
      },
    })

    const pause = () => loop.pause()
    const resume = () => loop.play()
    element.addEventListener('mouseenter', pause)
    element.addEventListener('mouseleave', resume)

    return () => {
      window.clearTimeout(settle)
      trigger.kill()
      loop.kill()
      loopRef.current = null
      element.removeEventListener('mouseenter', pause)
      element.removeEventListener('mouseleave', resume)
    }
  }, [reduced, root])

  // Run only while the strip is on screen and the tab is visible.
  useEffect(() => {
    const loop = loopRef.current
    if (!loop) return
    if (active) loop.play()
    else loop.pause()
  }, [active])

  return (
    <div ref={root} className="overflow-hidden border-y border-line py-4" aria-hidden>
      <div data-track className="flex w-max will-change-transform">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {marqueeWords.map((word) => (
              <span key={word} className="flex items-center">
                <span className="display px-6 text-sm font-semibold tracking-[0.16em] text-muted">{word}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
