import type { AppProps } from 'next/app'
import dynamic from 'next/dynamic'
import { Rubik, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/react'

import '@/styles/globals.css'
import DevFrameProbe from '@/components/DevFrameProbe'
import FieldMotion from '@/components/FieldMotion'
import PageTransition from '@/components/PageTransition'
import Starfield from '@/components/Starfield'

const Cursor = dynamic(() => import('@/components/Cursor'), { ssr: false })
const SmoothScroll = dynamic(() => import('@/components/SmoothScroll'), { ssr: false })

const body = Rubik({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <div className={`${body.variable} ${display.variable} font-sans`}>
        <Starfield />
        <div className="relative z-10">
          <SmoothScroll />
          <Cursor />
          <PageTransition>
            <Component {...pageProps} />
          </PageTransition>
          <Analytics />
          <FieldMotion />
          {process.env.NODE_ENV === 'development' && <DevFrameProbe />}
        </div>
      </div>
    </ThemeProvider>
  )
}
