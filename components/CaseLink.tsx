'use client'

import Link from 'next/link'
import { useRouter } from 'next/router'
import { useRef, type MouseEvent, type ReactNode } from 'react'

import { useLiteMotion } from '@/lib/capability'
import { startViewTransition, supportsViewTransition } from '@/lib/view-transition'

/**
 * A case-study link that carries the card into the page it opens.
 *
 * The name is set on the card only at click time rather than sitting on the
 * markup: a permanently named element is lifted out of every snapshot on the
 * page, and twelve of them would follow a reader around for no reason. The
 * destination's cover carries the matching name, so the browser pairs the two
 * and morphs one into the other. Without support, or with less motion asked
 * for, this is an ordinary link.
 */
export default function CaseLink({
  href,
  name,
  className,
  children,
}: {
  href: string
  name: string
  className?: string
  children: ReactNode
}) {
  const router = useRouter()
  const still = useLiteMotion()
  const busy = useRef(false)

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (still || !supportsViewTransition()) return
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (busy.current) return

    event.preventDefault()
    busy.current = true

    const card = event.currentTarget
    card.style.setProperty('view-transition-name', name)

    // Only the navigation is awaited. Waiting for a frame here would never
    // return: rendering is suspended while the update callback is pending, so
    // the new snapshot would never be taken and the page would appear to hang.
    void startViewTransition(() => router.push(href).then(() => undefined)).finally(() => {
      busy.current = false
      if (card.isConnected) card.style.removeProperty('view-transition-name')
    })
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}
