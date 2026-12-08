'use client'

import { useEffect, useRef } from 'react'

import { useLiteMotion } from '@/lib/capability'

const WIDTH = 676
const HEIGHT = 839

/**
 * The hero mark, pre-rendered once from the WebGL scene it replaced.
 *
 * The scene was the largest chunk on the site and the only WebGL context on the
 * page, all to turn one extruded mark at about ten degrees a second. A still of
 * that same render, tilted a few degrees under the pointer, keeps the depth
 * without the 670 kB, the draw calls or a second frame loop competing with the
 * scroll.
 */
export default function ProfilePlate() {
  const root = useRef<HTMLDivElement>(null)
  const still = useLiteMotion()

  useEffect(() => {
    const host = root.current
    if (!host || still) return

    const plate = host.firstElementChild as HTMLElement | null
    if (!plate) return

    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0

    const tick = () => {
      frame = 0
      x += (targetX - x) * 0.08
      y += (targetY - y) * 0.08
      plate.style.transform = `perspective(900px) rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`

      if (Math.abs(targetX - x) > 0.02 || Math.abs(targetY - y) > 0.02) {
        frame = requestAnimationFrame(tick)
      }
    }

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientY / window.innerHeight - 0.5) * -6
      targetY = (event.clientX / window.innerWidth - 0.5) * 9
      if (!frame) frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      plate.style.transform = ''
    }
  }, [still])

  return (
    <div ref={root} aria-hidden className="absolute inset-0 grid place-items-center">
      <div className="h-full w-full">
        <picture className={still ? 'block h-full w-full' : 'plate-float block h-full w-full'}>
          <source type="image/webp" srcSet="/plate/mark.webp" />
          <img
            src="/plate/mark.png"
            alt=""
            width={WIDTH}
            height={HEIGHT}
            decoding="async"
            className="h-full w-full object-contain"
          />
        </picture>
      </div>
    </div>
  )
}
