import Link from 'next/link'

import Horizon from '@/components/Horizon'
import PageHead from '@/components/PageHead'
import { site } from '@/lib/site'

export default function NotFound() {
  return (
    <>
      <PageHead title={`Page not found — ${site.name}`} path="/404" />
      <main className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <div
          aria-hidden
          className="hz-decor pointer-events-none absolute right-[-28%] top-1/2 w-[min(96vw,620px)] -translate-y-1/2 opacity-70 md:right-[-4%] md:w-[min(52vw,720px)]"
        >
          <Horizon parallax={false} />
        </div>
        <div className="shell relative z-10 py-24">
          <h1 className="display max-w-2xl text-[clamp(2.8rem,8vw,6rem)] leading-[0.9]">Page not found.</h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            The link may be out of date, or the page has moved.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              Back home
            </Link>
            <Link href="/#work" className="btn btn-line">
              Work
            </Link>
            <Link href="/#contact" className="btn btn-line">
              Contact
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
