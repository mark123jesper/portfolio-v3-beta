import Link from 'next/link'

import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Nav from '@/components/Nav'
import PageHead from '@/components/PageHead'
import TextReveal from '@/components/TextReveal'
import { Reveal, SectionLabel, ArrowUpRight } from '@/components/ui'
import { site } from '@/lib/site'

const numbers = [
  ['Home first load, Next report', '204 kB', '186 kB'],
  ['Scripts fetched for /', '650 kB', '654 kB'],
  ['Hero scene chunk', '669 kB', '669 kB, capable devices only'],
  ['Hero still', '—', '72 kB WebP, every device'],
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
  isPartOf: { '@type': 'WebSite', url: site.url, name: `${site.brand} — ${site.name}` },
}

export default function Motion() {
  return (
    <>
      <PageHead
        title={`How this site moves — ${site.name}`}
        description="The scroll and motion system behind this portfolio: one frame loop, a shared motion vocabulary, what happens when a reader asks for less, and the numbers behind the decisions."
        path="/motion"
      />
      <JsonLd data={graph} />

      <a
        href="#motion-body"
        className="sr-only rounded-full bg-ink px-5 py-3 text-sm text-paper focus:not-sr-only focus:fixed focus:left-6 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>

      <Nav />

      <main id="motion-body" className="shell pb-24 pt-28 md:pt-36">
        <Link href="/" className="label link-underline inline-flex items-center gap-2 text-muted hover:text-accent">
          <span aria-hidden>←</span> Home
        </Link>

        <header className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="label text-accent">Site engineering</p>
            <TextReveal
              as="h1"
              className="mt-5 font-display text-[clamp(2.3rem,5.2vw,3.8rem)] font-light leading-[1.02] tracking-[-0.03em] text-ink"
            >
              How this site moves.
            </TextReveal>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              Motion here is part of the interface, not a layer on top of it: one frame loop, one vocabulary, and a
              page that gives the reader less when they ask for less. This is the working note behind that — what runs,
              what it costs, and where it deliberately stops.
            </p>
          </div>
          <p className="text-sm leading-relaxed text-muted md:col-span-4 md:justify-self-end">
            The site is the demo. Everything below is visible on the page you are reading, and the numbers are measured
            on the production build rather than estimated.
          </p>
        </header>

        <section className="mt-20 border-t border-line pt-10">
          <Reveal>
            <SectionLabel index="01">One frame loop</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">The scroll owns one clock</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Lenis holds the scroll position and GSAP&rsquo;s ticker drives it, so the page advances once per frame
                instead of once per input event. ScrollTrigger reads the same position on that same tick, which means
                the hero, the section numerals and the header rule can never disagree about where the page is — the
                bug that appears when a library and a CSS smooth-scroll both think they are in charge.
              </p>
              <p>
                The header&rsquo;s progress rule is a direct style write from that one measurement rather than its own
                animation library subscription. On a page like this, the cheapest optimisation is not doing the same
                work twice.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <Reveal>
            <SectionLabel index="02">The vocabulary</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">Six numbers, in one place</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Every easing and duration lives in <code className="text-ink">lib/motion.ts</code>. Three animation
                systems read from it, so the site speeds up or slows down as one object.
              </p>
            </div>
            <div className="md:col-span-8">
              <dl className="divide-y divide-line border-y border-line">
                {grammar.map(([label, value, note]) => (
                  <div key={label} className="grid gap-2 py-4 sm:grid-cols-[7rem_10rem_1fr] sm:items-baseline sm:gap-6">
                    <dt className="label text-muted">{label}</dt>
                    <dd className="font-mono text-xs text-ink">{value}</dd>
                    <dd className="text-sm leading-relaxed text-muted">{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <Reveal>
            <SectionLabel index="03">What moves</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">Transforms, opacity, and nothing else</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                The horizon behind the hero is three SVG arcs drifting and opening at different rates while the glow
                lifts and the layer recedes. The section numerals drift against the scroll while a bronze rule grows to
                full height. Both are scrubbed by ScrollTrigger over the element&rsquo;s own travel, and both animate
                only <code className="text-ink">transform</code> and <code className="text-ink">opacity</code>, so the
                browser never re-lays-out the page while it is moving.
              </p>
              <p>
                Layers are promoted with <code className="text-ink">will-change</code> only while their section is on
                screen. Four full-size SVG layers kept composited for a whole session is memory a phone does not have
                to spare once the hero is gone.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <Reveal>
            <SectionLabel index="04">Less, when asked</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">The preference is a subscription, not a flag</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Reading <code className="text-ink">prefers-reduced-motion</code> once at mount is the easy version, and
                it is wrong: a reader who turns it on while the page is open keeps the smooth scroll, the scrubbed
                backdrops and the hero drift until they reload. Here the preference is watched. Lenis is destroyed,
                the timelines revert and the plate holds still, without a refresh — and turning it back on rebuilds
                them.
              </p>
              <p>
                The same path serves constrained devices: Data Saver, a very slow connection or a phone reporting
                little memory gets the still version. The marquee stops answering the scroll, the portrait stops
                drifting, the hero holds. Nothing is hidden and nothing breaks; the page simply spends less.
              </p>
              <p>
                Either version can be forced, so the still one can be looked at on a desktop and the moving one on a
                phone: <Link href="/?motion=lite" className="link-underline text-ink">?motion=lite</Link> keeps the
                hero still, <Link href="/?motion=full" className="link-underline text-ink">?motion=full</Link> leaves
                it turning, unless the system asks for reduced motion, which always wins. The plate is what paints first either way; the scene replaces it only after the page has
                loaded, when the browser is idle and only where WebGL exists.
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
          <Reveal>
            <SectionLabel index="05">The numbers</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">What the decisions bought</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                First-load JavaScript is gzipped, from the production build. The hero image is the plate that replaced
                the scene.
              </p>
            </div>
            <div className="md:col-span-8">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-left">
                    <th className="label py-3 pr-4 text-muted">Measure</th>
                    <th className="label py-3 pr-4 text-muted">Before</th>
                    <th className="label py-3 text-muted">Now</th>
                  </tr>
                </thead>
                <tbody>
                  {numbers.map(([label, before, now]) => (
                    <tr key={label} className="border-b border-line/60">
                      <td className="py-3 pr-4 text-ink">{label}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-muted">{before}</td>
                      <td className="py-3 font-mono text-xs text-ink">{now}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                The scene painted about 100 draw calls per 800 ms while the hero was on screen and none once it was
                scrolled past — which was already the good version of a WebGL hero. Removing it removed the question.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <Reveal>
            <SectionLabel index="06">Where it degrades</SectionLabel>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl leading-snug text-ink">Honest fallbacks, not a polyfill</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted md:col-span-8">
              <p>
                Scroll-driven CSS animations are Chromium-only today, so the case-study images simply hold still
                elsewhere. Shared-element transitions need the View Transitions API, so other browsers get the plain
                crossfade the site already used. The scroll itself, the hero scrub and the numerals run on GSAP and
                work everywhere.
              </p>
              <p>
                The one thing this page does not claim is frame pacing on hardware it has never run on. A sampled field
                measurement reports when the first scroll is slow, and the next decision waits for that evidence rather
                than for an opinion.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="label text-muted">Next</p>
              <p className="mt-2 font-display text-xl text-ink">See the work this pays for.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-white"
              >
                Case studies
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/#contact"
                className="label inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-muted hover:text-ink"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
