'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

import type { Project } from '@/lib/site'

const WorkSpotlight = dynamic(() => import('@/components/sections/WorkSpotlight'), { ssr: false })

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options: { timeout: number }) => number
  cancelIdleCallback?: (handle: number) => void
}

/**
 * The featured switcher's code stays out of the first-load bundle and arrives
 * in an idle slice once the page has loaded, the same way the hero scene does.
 * The glass frame paints at once, so the section keeps its place while the
 * small chunk arrives.
 */
export default function WorkSpotlightLazy({ projects }: { projects: Project[] }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const idle = (window as IdleWindow).requestIdleCallback
    if (idle) {
      const handle = idle(() => setReady(true), { timeout: 1500 })
      return () => (window as IdleWindow).cancelIdleCallback?.(handle)
    }
    const timer = window.setTimeout(() => setReady(true), 300)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="glass mt-14 rounded-[2rem] p-5 md:p-8">
      {ready ? (
        <WorkSpotlight projects={projects} />
      ) : (
        <div
          aria-hidden
          className="min-h-[1110px] sm:min-h-[990px] md:min-h-[830px] lg:min-h-[645px] xl:min-h-[530px]"
        />
      )}
    </div>
  )
}
