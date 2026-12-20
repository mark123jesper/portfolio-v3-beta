'use client'

import { useLiteMotion } from '@/lib/capability'

/**
 * The site canvas: two fine star layers that drift at different speeds behind
 * every page. In the light theme the same layers become warm ink dust on ivory
 * under a soft daylight wash, warm from the upper right and cool from the
 * lower left. With `?motion=lite`, Data Saver or reduced motion the stars hold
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
      <div className="daylight-wash" />
      <div className="starfield starfield-a" />
      <div className="starfield starfield-b" />
    </div>
  )
}
