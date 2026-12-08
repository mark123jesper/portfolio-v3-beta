import type { CSSProperties, ReactNode } from 'react'

/**
 * A fixed frame whose media settles as it passes through the viewport.
 *
 * The animation is a CSS scroll-driven one: the browser advances it from the
 * element's own position in the scrollport, on the compositor, with no
 * JavaScript, no scroll listener and no bundle cost. Where scroll-driven
 * animations are unsupported the picture is simply still, which is why this is
 * decoration rather than a reveal. The keyframes live in globals.css.
 *
 * `style` exists so a case-study cover can carry a view-transition name and be
 * paired with the card that opened it.
 */
export default function MediaSettle({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <div className={`media-settle overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  )
}
