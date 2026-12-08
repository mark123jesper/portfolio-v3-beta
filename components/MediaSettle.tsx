import type { ReactNode } from 'react'

/**
 * A fixed frame whose media settles as it passes through the viewport.
 *
 * The animation is a CSS scroll-driven one: the browser advances it from the
 * element's own position in the scrollport, on the compositor, with no
 * JavaScript, no scroll listener and no bundle cost. Where scroll-driven
 * animations are unsupported the picture is simply still, which is why this is
 * decoration rather than a reveal. The keyframes live in globals.css.
 */
export default function MediaSettle({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`media-settle overflow-hidden ${className}`}>{children}</div>
}
