'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

import BrandMark from '@/components/BrandMark'
import { useMotionPreference } from '@/lib/motion'

const Scene = dynamic(() => import('./ProfileScene'), { ssr: false })

/**
 * Mounts the WebGL portrait only when it is wanted. A reader who prefers
 * reduced motion gets the drawn mark instead and the three.js bundle is never
 * fetched; everyone else gets the still mark until the scene's chunk lands, so
 * the frame is never empty.
 *
 * The preference is read after mount, which keeps the server HTML and the first
 * client render identical.
 */
export default function ProfileStage() {
  const reduced = useMotionPreference()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted || reduced) {
    return (
      <div className="grid h-full w-full place-items-center">
        <BrandMark className="h-1/2 w-1/2 text-ink opacity-70" />
      </div>
    )
  }

  return <Scene />
}
