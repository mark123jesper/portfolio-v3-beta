'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Lenis from 'lenis'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { getLenis, setLenis } from '@/lib/lenis'
import { SCROLL, useMotionPreference } from '@/lib/motion'

/** Where each page was left, so history navigation can put it back. */
const positions = new Map<string, number>()
let loaded = false

const STORAGE_KEY = 'scroll-positions'

const loadPositions = () => {
  if (loaded) return
  loaded = true

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return
    for (const [path, y] of Object.entries(JSON.parse(raw) as Record<string, number>)) {
      if (typeof y === 'number') positions.set(path, y)
    }
  } catch {
    // Storage can be blocked; the in-memory map still covers the session.
  }
}

const savePositions = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(positions)))
  } catch {
    // Same: a blocked store only costs restoration on reload.
  }
}

const currentPath = () => window.location.pathname + window.location.search

const splitHash = (url: string) => {
  const index = url.indexOf('#')
  return index === -1 ? { path: url, hash: '' } : { path: url.slice(0, index), hash: url.slice(index + 1) }
}

const byId = (hash: string) => {
  try {
    return document.getElementById(decodeURIComponent(hash))
  } catch {
    return null
  }
}

/**
 * Smooth scrolling for the whole site.
 *
 * Lenis owns the scroll position and GSAP's ticker drives it, so there is one
 * requestAnimationFrame loop instead of two competing ones, and ScrollTrigger
 * reads the same position on every frame. The reader's motion preference is
 * watched rather than read once: flipping it hands the page back to native
 * scrolling and reverts the ScrollTrigger timelines instead of leaving them
 * running until a reload.
 *
 * Hashes, history and focus live in a second effect, because they have to
 * behave the same whether or not Lenis is running.
 */
export default function SmoothScroll() {
  const router = useRouter()
  const reduced = useMotionPreference()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({ duration: SCROLL.duration, autoRaf: false })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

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
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      setLenis(null)
      lenis.destroy()
    }
  }, [reduced, router.events])

  useEffect(() => {
    loadPositions()

    const previousRestoration = window.history.scrollRestoration
    // The router resets the scroll on navigation and the browser would restore
    // it on reload; both are handled below, so they must not also fight us.
    window.history.scrollRestoration = 'manual'

    /**
     * Where the section has to sit for the header to clear it. Lenis honours the
     * target's own scroll margin; `scrollIntoView` would honour that and the
     * document's scroll padding as well, so the still version used to stop a
     * header's worth of page lower than the smooth one. Both now subtract the
     * same margin.
     */
    const landing = (target: HTMLElement) => {
      const margin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop)
      const offset = Number.isFinite(margin) ? margin : 0
      return target.getBoundingClientRect().top + window.scrollY - offset
    }

    const jumpTo = (target: HTMLElement | number) => {
      const lenis = getLenis()
      if (lenis) {
        lenis.scrollTo(target, { immediate: true })
        return
      }
      if (typeof target === 'number') window.scrollTo(0, target)
      else window.scrollTo(0, landing(target))
    }

    const glideTo = (target: HTMLElement) => {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(target, { duration: SCROLL.duration })
      else window.scrollTo(0, landing(target))
    }

    // Move focus, not just the viewport: a keyboard reader who follows a skip
    // link or a section anchor should land inside the section. Mouse clicks
    // leave focus where it was, so the section never gets a stray ring.
    const moveFocus = (target: HTMLElement) => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.setAttribute('data-scroll-target', '')
      target.addEventListener('blur', () => target.removeAttribute('data-scroll-target'), { once: true })
      target.focus({ preventScroll: true })
    }

    const onAnchorClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const url = new URL(anchor.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname !== window.location.pathname || !url.hash) return

      const target = byId(url.hash.slice(1))
      if (!target) return

      event.preventDefault()

      // The full-screen menu stops Lenis while it is open; a hash link closes
      // the menu, so the page is handed back before travelling.
      const lenis = getLenis()
      lenis?.start()

      const keyboard = event.detail === 0
      if (lenis) {
        lenis.scrollTo(target, {
          duration: SCROLL.duration,
          onComplete: keyboard ? () => moveFocus(target) : undefined,
        })
      } else {
        window.scrollTo(0, landing(target))
        if (keyboard) moveFocus(target)
      }

      // replaceState, not pushState: back should still leave the page rather
      // than step through every section that was visited.
      window.history.replaceState(null, '', url.hash)
    }

    const onHashChange = () => {
      const { hash } = splitHash(window.location.href)
      const target = hash ? byId(hash) : null
      if (target) glideTo(target)
    }

    // A same-document hash change does not reload the page, so the browser
    // cannot be relied on to scroll to it once Lenis owns the scroll.
    window.addEventListener('hashchange', onHashChange)

    let popped = false
    const onPopState = () => {
      popped = true
    }

    const onRouteStart = () => {
      positions.set(currentPath(), window.scrollY)
      savePositions()
    }

    const onRouteComplete = (url: string) => {
      ScrollTrigger.refresh()

      const restore = popped
      popped = false
      const { path, hash } = splitHash(url)
      const target = hash ? byId(hash) : null

      // Next applies its own reset on navigation; run a frame later so this is
      // the last word, and so the restored position is measured against the
      // new page's height rather than the old one's.
      requestAnimationFrame(() => {
        if (target) {
          jumpTo(target)
          return
        }

        if (restore) {
          const saved = positions.get(path)
          if (saved !== undefined) {
            jumpTo(saved)
            return
          }
        }

        jumpTo(0)
      })
    }

    document.addEventListener('click', onAnchorClick)
    window.addEventListener('popstate', onPopState)
    const onPageHide = () => {
      positions.set(currentPath(), window.scrollY)
      savePositions()
    }
    window.addEventListener('pagehide', onPageHide)

    router.events.on('routeChangeStart', onRouteStart)
    router.events.on('routeChangeComplete', onRouteComplete)

    // A reload starts at the top natively. Put the reader back where they were,
    // unless a hash says otherwise.
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigation?.type === 'reload' && !window.location.hash) {
      const saved = positions.get(currentPath())
      if (saved !== undefined) requestAnimationFrame(() => jumpTo(saved))
    }

    return () => {
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('pagehide', onPageHide)
      router.events.off('routeChangeStart', onRouteStart)
      router.events.off('routeChangeComplete', onRouteComplete)
      window.history.scrollRestoration = previousRestoration
    }
  }, [router.events])

  return null
}
