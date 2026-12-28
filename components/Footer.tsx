'use client'

import Link from 'next/link'
import { useRouter } from 'next/router'
import Wordmark from '@/components/Wordmark'
import { site } from '@/lib/site'

export default function Footer() {
  const { pathname } = useRouter()
  const onHome = pathname === '/'

  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <Wordmark />
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            © {new Date().getFullYear()} {site.name} · {site.siteName}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs text-muted">
          <Link href="/resume" className="label link-underline hover:text-accent">
            Résumé
          </Link>
          <Link href="/motion" className="label link-underline hover:text-accent">
            How this site moves
          </Link>
          <a href={onHome ? '#top' : '/'} className="label link-underline hover:text-accent">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
