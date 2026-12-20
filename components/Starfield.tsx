'use client'

import { useLiteMotion } from '@/lib/capability'

/**
 * The site canvas: two fine star layers that drift at different speeds behind
 * every page. In the light theme the same layers become a faint ink dust on
 * warm paper. With `?motion=lite`, Data Saver or reduced motion they hold
 * still.
 */
export default function Starfield() {
  const still = useLiteMotion()

  return (
    <div
      aria-hidden
      data-still={still ? 'true' : undefined}
      className="starfield-host pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="starfield starfield-a" />
      <div className="starfield starfield-b" />
    </div>
  )
}
