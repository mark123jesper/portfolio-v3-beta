'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'

import { useLiteMotion } from '@/lib/capability'
import { SCROLL } from '@/lib/motion'

/**
 * The eclipse ring: the focal device of the site.
 *
 * One giant off-centre circle sits to the right of its square, a dark disc
 * with a warm gold rim on one side and a cool blue edge on the other. Thin
 * orbital arcs turn slowly around it, a band of blue light streaks sweeps in
 * from the left, and two soft flares sit where the rim faces the streaks.
 * Children render inside the disc, so the hero can frame the cat mark in it.
 *
 * The scroll work is one scrubbed timeline: the three layers drift at
 * different rates and open outwards while the whole piece recedes, so the hero
 * behaves like a backdrop moving past a camera. Transform and opacity only,
 * so the browser never re-lays-out while scrolling. Where the browser can
 * drive the same motion from the scroll position itself, the animation runs on
 * the compositor and this file hands it the range; the GSAP timeline is the
 * fallback. Decorative uses pass `parallax={false}`.
 */
const CX = 470
const CY = 400
const R = 228

const LAYERS = [
  { key: 'orbits', drift: -70, scale: 1.1 },
  { key: 'streaks', drift: 26, scale: 1.03 },
  { key: 'disc', drift: -36, scale: 1.07 },
]

function nativeScrub(host: HTMLElement, hero: Element, layers: SVGElement[]) {
  if (typeof document === 'undefined' || !('animationTimeline' in document.documentElement.style)) return null

  const animated = [...layers, host]
  const setRange = () => {
    const range = `0 ${Math.max(1, Math.round(hero.getBoundingClientRect().height))}px`
    animated.forEach((element) => element.style.setProperty('animation-range', range))
  }

  layers.forEach((layer, index) => {
    const { style } = layer
    style.setProperty('--drift', `${LAYERS[index].drift}px`)
    style.setProperty('--scale', String(LAYERS[index].scale))
    style.setProperty('animation', 'layer-drift linear both')
    style.setProperty('animation-timeline', 'scroll(root)')
  })

  host.style.setProperty('animation', 'layer-fade linear both')
  host.style.setProperty('animation-timeline', 'scroll(root)')
  host.setAttribute('data-scrub', 'native')

  setRange()

  const observer = new ResizeObserver(setRange)
  observer.observe(hero)

  return () => {
    observer.disconnect()
    host.removeAttribute('data-scrub')
    animated.forEach((element) => {
      const { style } = element
      style.removeProperty('animation')
      style.removeProperty('animation-timeline')
      style.removeProperty('animation-range')
      style.removeProperty('--drift')
      style.removeProperty('--scale')
    })
  }
}

export default function Horizon({
  children,
  parallax = true,
}: {
  children?: ReactNode
  parallax?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const still = useLiteMotion()
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')
  const id = (name: string) => `${name}-${uid}`
  const paint = (name: string) => `url(#${id(name)})`

  useEffect(() => {
    const host = root.current
    if (!host || still || !parallax) return

    const hero = host.closest('section') ?? host
    const layers = Array.from(host.querySelectorAll<SVGGElement>('[data-layer]'))

    const native = nativeScrub(host, hero, layers)
    if (native) return native

    // GSAP is fetched only where the browser cannot drive the scrub from the
    // scroll position itself. Decorative horizons never get here, so inner
    // pages no longer pay for GSAP in their first load.
    let cancelled = false
    let context: { revert: () => void } | null = null

    void import('@/lib/gsap').then(({ gsap }) => {
      if (cancelled) return

      const promote = (isActive: boolean) => gsap.set(layers, { willChange: isActive ? 'transform' : 'auto' })

      context = gsap.context(() => {
        const timeline = gsap.timeline({
          // GSAP's own default is half a second; every tween here is one whole
          // unit of the timeline, so the drift runs the full height of the hero
          // instead of finishing at its halfway mark.
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: SCROLL.scrub,
            invalidateOnRefresh: true,
            // Promote the layers only while the hero is on screen. Keeping the
            // full-size SVG groups composited for a whole session costs memory on
            // a phone long after the hero is gone.
            onToggle: (self) => promote(self.isActive),
            onRefresh: (self) => promote(self.isActive),
          },
        })

        layers.forEach((layer, index) => {
          const { drift, scale } = LAYERS[index]
          timeline.to(layer, { y: drift, scale, svgOrigin: `${CX} ${CY}` }, 0)
        })

        // Let the ring fall back as the hero's copy takes over the screen,
        // starting after the first half of the travel so it is still legible
        // while the headline is on screen.
        timeline.to(host, { opacity: 0.4, duration: 0.45 }, 0.55)
      }, host)
    })

    return () => {
      cancelled = true
      context?.revert()
    }
  }, [still, parallax])

  return (
    <div
      ref={root}
      aria-hidden
      data-still={still ? 'true' : undefined}
      className="horizon relative aspect-square w-full"
    >
      <svg viewBox="0 0 800 800" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={id('beam')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--ring-blue)' }} stopOpacity="0" />
            <stop offset="0.22" style={{ stopColor: 'var(--ring-sky)' }} stopOpacity="0.85" />
            <stop offset="0.6" style={{ stopColor: 'var(--ring-blue)' }} stopOpacity="0.45" />
            <stop offset="1" style={{ stopColor: 'var(--ring-blue)' }} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id('gold')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--ring-gold)' }} stopOpacity="0" />
            <stop offset="0.45" style={{ stopColor: 'var(--ring-gold)' }} stopOpacity="0.8" />
            <stop offset="1" style={{ stopColor: 'var(--ring-gold-soft)' }} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={id('rim')} x1="0" y1="0.15" x2="1" y2="0.85">
            <stop offset="0" style={{ stopColor: 'var(--ring-ice)' }} />
            <stop offset="0.2" style={{ stopColor: 'var(--ring-sky)' }} />
            <stop offset="0.48" style={{ stopColor: 'var(--ring-mid)' }} />
            <stop offset="0.72" style={{ stopColor: 'var(--ring-gold)' }} />
            <stop offset="1" style={{ stopColor: 'var(--ring-warm)' }} />
          </linearGradient>
          <radialGradient id={id('flare')}>
            <stop offset="0" style={{ stopColor: 'var(--ring-flare-core)' }} stopOpacity="0.95" />
            <stop offset="0.35" style={{ stopColor: 'var(--ring-flare-warm)' }} stopOpacity="0.5" />
            <stop offset="1" style={{ stopColor: 'var(--ring-flare-warm)' }} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('flareBlue')}>
            <stop offset="0" style={{ stopColor: 'var(--ring-spark)' }} stopOpacity="0.95" />
            <stop offset="0.4" style={{ stopColor: 'var(--ring-flare-blue)' }} stopOpacity="0.45" />
            <stop offset="1" style={{ stopColor: 'var(--ring-blue)' }} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbital arcs behind the disc */}
        <g data-layer="orbits">
          <g className="orbit-b">
            <g transform={`rotate(-16 ${CX} ${CY})`} fill="none">
              <ellipse cx={CX} cy={CY} rx="394" ry="150" stroke={paint('gold')} strokeWidth="1" opacity="0.55" />
              <ellipse cx={CX} cy={CY} rx="360" ry="196" stroke={paint('gold')} strokeWidth="0.8" opacity="0.35" />
              <ellipse cx={CX} cy={CY} rx="420" ry="112" stroke="var(--ring-sky)" strokeWidth="0.7" opacity="0.22" />
            </g>
          </g>
          <g className="orbit-a">
            <g transform={`rotate(8 ${CX} ${CY})`} fill="none">
              <circle
                cx={CX}
                cy={CY}
                r="312"
                stroke={paint('gold')}
                strokeWidth="0.9"
                strokeDasharray="180 1780"
                strokeLinecap="round"
                opacity="0.8"
              />
              <circle
                cx={CX}
                cy={CY}
                r="286"
                stroke="var(--ring-sky)"
                strokeWidth="0.9"
                strokeDasharray="120 1680"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle
                cx={CX}
                cy={CY}
                r="344"
                stroke="var(--ring-gold)"
                strokeWidth="0.7"
                strokeDasharray="90 2070"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>
            <circle cx="748" cy="252" r="1.6" fill="var(--ring-gold)" opacity="0.85" />
            <circle cx="212" cy="560" r="1.3" fill="var(--ring-sky)" opacity="0.8" />
            <circle cx="636" cy="690" r="1.1" fill="var(--ring-spark)" opacity="0.65" />
          </g>
          <g className="orbit-c">
            <circle
              cx={CX}
              cy={CY}
              r="264"
              fill="none"
              stroke="var(--ring-gold)"
              strokeWidth="0.8"
              strokeDasharray="40 1620"
              strokeLinecap="round"
              opacity="0.6"
            />
            <circle cx="700" cy="178" r="1.2" fill="var(--ring-spark)" opacity="0.7" />
          </g>
        </g>

        {/* Cool light streaks sweeping in from the left */}
        <g data-layer="streaks">
          <g className="streak-drift" fill="none" strokeLinecap="round">
            <path
              d="M -40 420 C 130 418 250 452 420 486 C 570 516 710 538 850 556"
              stroke={paint('beam')}
              strokeWidth="18"
              opacity="0.1"
            />
            <path
              d="M -40 434 C 140 432 264 474 462 502 C 610 522 740 544 850 560"
              stroke={paint('beam')}
              strokeWidth="5"
              opacity="0.34"
            />
            <path
              d="M -40 444 C 150 442 272 486 470 510 C 620 528 742 550 850 568"
              stroke={paint('beam')}
              strokeWidth="1.6"
              opacity="0.85"
            />
            <path
              d="M -30 408 C 120 404 240 438 392 468 C 520 494 660 518 810 540"
              stroke={paint('beam')}
              strokeWidth="1.1"
              opacity="0.65"
            />
            <path
              d="M -20 462 C 160 462 300 508 500 526 C 640 538 760 560 850 580"
              stroke={paint('beam')}
              strokeWidth="2.4"
              opacity="0.5"
            />
            <path
              d="M 10 384 C 150 380 260 410 386 442"
              stroke={paint('beam')}
              strokeWidth="0.9"
              opacity="0.45"
            />
            <path
              d="M -30 486 C 150 492 320 536 520 548 C 660 556 770 578 850 596"
              stroke={paint('beam')}
              strokeWidth="0.9"
              opacity="0.35"
            />
            <path d="M 70 456 C 190 470 300 504 430 520" stroke="var(--ring-spark)" strokeWidth="1.2" opacity="0.6" />
            <circle cx="430" cy="486" r="30" fill={paint('flareBlue')} opacity="0.55" />
            <circle cx="392" cy="468" r="18" fill={paint('flareBlue')} opacity="0.45" />
          </g>
          <g className="orbit-a">
            <g transform={`rotate(140 ${CX} ${CY})`} fill="none">
              <circle
                cx={CX}
                cy={CY}
                r="244"
                stroke={paint('beam')}
                strokeWidth="1.6"
                strokeDasharray="230 1300"
                strokeLinecap="round"
                opacity="0.75"
              />
              <circle
                cx={CX}
                cy={CY}
                r="252"
                stroke={paint('beam')}
                strokeWidth="6"
                strokeDasharray="150 1380"
                strokeLinecap="round"
                opacity="0.22"
              />
            </g>
          </g>
        </g>

        {/* The dark disc and its rim */}
        <g data-layer="disc">
          <g className="ring-breathe" fill="none">
            <circle cx={CX} cy={CY} r="254" stroke={paint('rim')} strokeWidth="14" opacity="0.12" />
            <circle cx={CX} cy={CY} r="238" stroke={paint('rim')} strokeWidth="5" opacity="0.35" />
          </g>
          <circle className="hz-disc" cx={CX} cy={CY} r={R} />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={paint('rim')} strokeWidth="2.6" />
          <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke={paint('gold')} strokeWidth="1" opacity="0.4" />
          <circle cx={CX} cy={CY} r={R - 14} fill="none" stroke="var(--ring-gold)" strokeWidth="0.8" opacity="0.22" />
          <circle cx={CX - R} cy={CY} r="34" fill={paint('flareBlue')} />
          <circle cx={CX + R} cy={CY} r="38" fill={paint('flare')} />
          <circle cx={CX - R} cy={CY} r="2.4" fill="var(--ring-spark)" />
          <circle cx={CX + R} cy={CY} r="2.6" fill="var(--ring-flare-core)" />
        </g>
      </svg>

      {children ? (
        <div className="absolute left-[38.75%] top-[30%] grid h-[40%] w-[40%] place-items-center">{children}</div>
      ) : null}
    </div>
  )
}
