'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Lenis from 'lenis'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { setLenis } from '@/lib/lenis'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Smooth scrolling for the whole site.
 *
 * Lenis owns the scroll position and GSAP's ticker drives it, so there is one
 * requestAnimationFrame loop instead of two competing ones, and ScrollTrigger
 * reads the same position on every frame. Anchors get the same easing, landing
 * where their scroll-margin says. With reduced motion the component does
 * nothing: the page keeps native scrolling and the ScrollTrigger timelines stay
 * pinned in one place.
 */
export default function SmoothScroll() {
  const router = useRouter()

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      // A touch longer than the default so a wheel flick trails off rather than
      // stopping dead. Anchors take the same curve.
      duration: 1.1,
      autoRaf: false,
    })

    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    // Lenis's own anchor handling leaves the browser's native jump in place, so
    // the click scrolls twice and lands past the section. Cancel it here and
    // hand the target over once; scrollTo already honours scroll-margin, which
    // is what keeps the section clear of the fixed header.
    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!target) return

      event.preventDefault()
      lenis.scrollTo(target, { duration: 1.1 })
      // replaceState, not pushState: back should still leave the page rather
      // than step through every section that was visited.
      window.history.replaceState(null, '', url.hash)
    }

    document.addEventListener('click', onAnchorClick)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Fonts and images change the document height after first paint; measure
    // again once they have landed so no trigger starts from a stale position.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => {})
    window.addEventListener('load', refresh)

    router.events.on('routeChangeComplete', refresh)

    return () => {
      router.events.off('routeChangeComplete', refresh)
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      setLenis(null)
      lenis.destroy()
    }
  }, [router.events])

  return null
}
