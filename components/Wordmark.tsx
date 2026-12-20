import { site } from '@/lib/site'

/**
 * The wordmark: a thin ring with a dot, then the studio name in widely spaced
 * uppercase. One mark for every page header and the footer.
 */
export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0 text-accent" fill="none">
        <circle cx="12" cy="12" r="10.4" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
      <span className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.3em] text-ink">
        {site.brand}
      </span>
    </span>
  )
}
