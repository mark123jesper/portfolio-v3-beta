import Link from 'next/link'

import Footer from '@/components/Footer'
import Horizon from '@/components/Horizon'
import JsonLd from '@/components/JsonLd'
import Nav from '@/components/Nav'
import PageHead from '@/components/PageHead'
import TextReveal from '@/components/TextReveal'
import { Reveal } from '@/components/ui'
import { site } from '@/lib/site'

const numbers = [
  ['Home first load, Next report', '204 kB', '186 kB'],
  ['Home scripts fetched, uncompressed', '650 kB', '652 kB'],
  ['/work first load, Next report', '202 kB', '158 kB'],
  ['/motion first load, Next report', '181 kB', '137 kB'],
  ['Hero scene chunk, deferred', '669 kB', '669 kB, after load, capable devices only'],
  ['Hero still', 'none', '72 kB WebP, every device'],
  ['WebGL work with the hero off screen', '0 draw calls', '0, scene paused'],
]

const grammar = [
  ['Curve', 'cubic-bezier(0.22, 1, 0.36, 1)', 'One ease-out, shared by framer-motion, GSAP and CSS.'],
  ['Enter', '320 ms', 'Route changes and theme flips.'],
  ['Reveal', '750 ms', 'Sections entering the viewport.'],
  ['Word', '900 ms', 'A headline rising through its mask.'],
  ['Scroll', '1.1 s', 'Lenis easing, and the same curve for anchors.'],
  ['Scrub', '0.6', 'How far the scrubbed timelines trail the scroll.'],
]

const graph = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'How this site moves',
  author: { '@type': 'Person', name: site.name, url: site.url },
  url: `${site.url}/motion`,
  about: ['scroll animation', 'accessible motion', 'web performance'],
  isPartOf: { '@type': 'WebSite', url: site.url, name: site.siteName },
}

export default function Motion() {
  return (
    <>
      <PageHead
        title={`How this site moves — ${site.name}`}
        description="The scroll and motion system behind this portfolio: one frame loop, shared timings, what happens when a reader asks for less, and the measured numbers."
        path="/motion"
      />
      <JsonLd data={graph} />

      <a
        href="#motion-body"
        className="sr-only rounded-full bg-ink px-5 py-3 text-sm text-paper focus:not-sr-only focus:fixed focus:left-6 focus:top-20 focus:z-50"
      >
        Skip to content
      </a>

      <Nav />

      <main id="motion-body" className="shell pb-24 pt-28 md:pt-36">
        <header className="relative overflow-hidden">
          <div
            aria-hidden
            className="hz-decor pointer-events-none absolute right-[-18%] top-[-9rem] hidden w-[min(48vw,620px)] opacity-50 lg:block"
          >
            <Horizon parallax={false} />
          </div>

          <div className="relative z-10">
            <Link href="/" className="label link-underline inline-flex items-center gap-2 text-muted hover:text-accent">
              <span aria-hidden>←</span> Home
            </Link>

            <div className="mt-8 max-w-2xl">
              <TextReveal as="h1" className="display text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[0.92]">
                How this site moves.
              </TextReveal>
              <p className="mt-6 text-[15px] leading-relaxed text-muted">
                This page describes the scroll and motion system on this site: the frame loop, the timings, what happens
                when a reader asks for less movement, and the numbers measured on the production build.
              </p>
            </div>
          </div>
        </header>

        <section className="mt-20 border-t border-line pt-10">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">One clock for the scroll</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Lenis holds the scroll position and the GSAP ticker drives it, so the page advances once per frame
                instead of once per input event. ScrollTrigger reads the same position on that same tick. The hero and
                the header rule therefore always agree about where the page is, which is where a smooth-scroll library
                and a CSS scroll behaviour start to disagree.
              </p>
              <p>
                The progress rule under the header is a direct style write from that one measurement. It does not
                subscribe to an animation of its own, so nothing is measured twice.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">Easing and duration</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The six values live in <code className="text-ink">lib/motion.ts</code>. framer-motion, GSAP and CSS all
                read from it, so the whole site changes speed from one file.
              </p>
            </div>
            <div className="md:col-span-8">
              <dl className="divide-y divide-line border-y border-line">
                {grammar.map(([label, value, note]) => (
                  <div key={label} className="grid gap-2 py-4 sm:grid-cols-[7rem_10rem_1fr] sm:items-baseline sm:gap-6">
                    <dt className="label text-muted">{label}</dt>
                    <dd className="font-mono text-xs text-beam">{value}</dd>
                    <dd className="text-sm leading-relaxed text-muted">{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">What animates</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                The eclipse ring behind the hero turns on a slow orbit, the blue streaks drift toward it, and the whole
                layer sinks and recedes as the hero leaves the screen. Two starfield layers move behind every page at
                different speeds. ScrollTrigger scrubs the hero over its own travel, and every property is{' '}
                <code className="text-ink">transform</code> or <code className="text-ink">opacity</code>, so the
                browser never re-lays-out the page while it is moving.
              </p>
              <p>
                The full-size SVG layers are promoted with <code className="text-ink">will-change</code> only while the
                hero is on screen. Kept composited for a whole session, they are memory a phone does not have to spare
                once the hero is gone. The featured switcher in the work section fades and rises the next project, and
                swaps it without motion when a reader asks for less.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">Reduced motion and slow devices</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Reading <code className="text-ink">prefers-reduced-motion</code> once at mount leaves a reader who
                turns it on while the page is open with the smooth scroll and the hero drift until they reload. This
                site watches the preference instead. Lenis is destroyed and the timelines revert without a refresh,
                and turning it back on rebuilds them.
              </p>
              <p>
                Data Saver, a very slow connection and a phone reporting little memory get the same still version. The
                marquee stops answering the scroll, the portrait stops drifting, and the starfield and the ring hold
                still.
              </p>
              <p>
                Either version can be forced with a link, so the still version can be looked at on a desktop and the
                moving one on a phone:{' '}
                <Link href="/?motion=lite" className="link-underline text-ink">
                  ?motion=lite
                </Link>{' '}
                keeps the hero and the starfield still,{' '}
                <Link href="/?motion=full" className="link-underline text-ink">
                  ?motion=full
                </Link>{' '}
                leaves them moving. Reduced motion wins over both. The plate paints first either way, and the scene
                replaces it only after the page has loaded, when the browser is idle and only where WebGL exists.
              </p>
              <p>
                The moving image on each case study is a CSS scroll-driven animation rather than a scroll listener.
                Where the browser supports <code className="text-ink">animation-timeline: view()</code> it runs on the
                compositor with no JavaScript at all; where it does not, the picture is still.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">Measured numbers</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Sizes from the production build. The Next.js report is gzipped JavaScript for the first load of a page;
                the script row counts the uncompressed files in the home page HTML, because that is the figure this
                page used to quote on its own.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="glass overflow-x-auto rounded-2xl px-5 md:px-6">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-line text-left">
                      <th className="label py-4 pr-4 text-muted">Measure</th>
                      <th className="label py-4 pr-4 text-muted">Before</th>
                      <th className="label py-4 text-muted">Now</th>
                    </tr>
                  </thead>
                  <tbody>
                    {numbers.map(([label, before, now]) => (
                      <tr key={label} className="border-b border-line/60">
                        <td className="py-3 pr-4 text-ink">{label}</td>
                        <td className="py-3 pr-4 font-mono text-xs text-muted">{before}</td>
                        <td className="py-3 font-mono text-xs text-beam">{now}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-muted">
                <p>
                  A first visit to the home page fetches 652 kB of script files, which is 219 kB gzipped including 31 kB
                  of polyfills. The 669 kB hero scene is not in that count: it is a separate chunk fetched after load,
                  on capable devices only. The featured switcher (4 kB) loads when the work section comes within
                  400 px of the screen, and the case-study lightbox (3 kB) loads on the first screenshot click.
                </p>
                <p>
                  GSAP is 44 kB gzipped. It stays in the first-load scripts on the home page because the hero headline
                  and scrub need it. On /work and /motion the page no longer requests it up front: the Next.js
                  first-load report fell from 202 kB and 181 kB to 158 kB and 137 kB. Smooth scroll still fetches GSAP
                  with Lenis after hydration.
                </p>
                <p>
                  The scene painted about 100 draw calls per 800 ms while the hero was on screen, and none after it
                  scrolled past.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="display text-xl leading-tight md:text-2xl">Fallbacks</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Scroll-driven CSS animations are Chromium-only today, so the case-study images hold still elsewhere.
                Shared-element transitions need the View Transitions API, so other browsers get a plain crossfade. The
                smooth scroll, the hero scrub and the theme change run on GSAP and framer-motion and work everywhere.
              </p>
              <p>
                Frame pacing on hardware this site has not run on is not measured. A sampled field measurement reports
                when the first scroll is slow, and the next change waits for that evidence.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="label text-muted">Next</p>
            <p className="display mt-2 text-xl">See the work.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className="btn btn-primary">
              Case studies
            </Link>
            <Link href="/#contact" className="btn btn-line">
              Get in touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
