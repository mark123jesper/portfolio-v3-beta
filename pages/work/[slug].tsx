import { useState, type CSSProperties } from 'react'
import type { GetStaticPaths, GetStaticProps } from 'next'
import Link from 'next/link'

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Lightbox from '@/components/Lightbox'
import MediaSettle from '@/components/MediaSettle'
import PageHead from '@/components/PageHead'
import TextReveal from '@/components/TextReveal'
import { Reveal, SectionLabel, Tag, ArrowUpRight } from '@/components/ui'
import {
  caseStudies,
  getCaseStudy,
  getNextCaseStudy,
  getPreviousCaseStudy,
  type CaseStudy,
} from '@/lib/case-studies'
import { avifSrcSet, colorOf, sizeOf, webpSrcSet } from '@/lib/images'
import { site } from '@/lib/site'

type Props = {
  study: CaseStudy
  next: { slug: string; title: string; summary: string }
  previous: { slug: string; title: string }
}

const personId = `${site.url}/#person`

export default function CaseStudyPage({ study, next, previous }: Props) {
  const [openShot, setOpenShot] = useState<number | null>(null)
  const [coverWidth, coverHeight] = sizeOf(study.cover.src)

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${site.url}/work/${study.slug}#work`,
        name: study.title,
        description: study.summary,
        url: `${site.url}/work/${study.slug}`,
        image: `${site.url}/og/${study.slug}.png`,
        dateModified: study.updated,
        genre: study.kicker,
        keywords: study.stack.join(', '),
        author: { '@id': personId, '@type': 'Person', name: site.name, url: site.url },
        isPartOf: { '@type': 'WebSite', url: site.url, name: `${site.brand} — ${site.name}` },
        ...(study.live ? { sameAs: [study.live] } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: `${site.url}/work` },
          { '@type': 'ListItem', position: 3, name: study.title, item: `${site.url}/work/${study.slug}` },
        ],
      },
    ],
  }

  return (
    <>
      <PageHead
        title={`${study.title} — ${site.name}`}
        description={study.summary}
        path={`/work/${study.slug}`}
        image={`${site.url}/og/${study.slug}.png`}
        imageAlt={`${study.title} — case study by ${site.name}`}
        type="article"
      />
      <JsonLd data={graph} />

      <a
        href="#case-body"
        className="sr-only rounded-full bg-ink px-5 py-3 text-sm text-paper focus:not-sr-only focus:fixed focus:left-6 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>

      <Nav />

      <main id="case-body">
        <article>
          <header className="shell pb-10 pt-28 md:pt-36">
            <Link
              href="/work"
              className="label link-underline inline-flex items-center gap-2 text-muted hover:text-accent"
            >
              <span aria-hidden>←</span> All work
            </Link>

            <div className="mt-8 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="label text-accent">
                  {study.kicker} · {study.year}
                </p>
                <TextReveal
                  as="h1"
                  className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4rem)] font-light leading-[1.02] tracking-[-0.03em] text-ink"
                >
                  {study.title}
                </TextReveal>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{study.summary}</p>
              </div>

              <dl className="self-end text-sm md:col-span-5 md:justify-self-end">
                <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
                  <dt className="label text-muted">Role</dt>
                  <dd className="text-ink">{study.role}</dd>
                  <dt className="label text-muted">Stack</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {study.stack.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </dd>
                  <dt className="label text-muted">Used for</dt>
                  <dd className="text-ink">{study.useCases.join(' · ')}</dd>
                  {study.live && study.liveLabel && (
                    <>
                      <dt className="label text-muted">Live</dt>
                      <dd>
                        <a
                          href={study.live}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline inline-flex items-center gap-1.5 text-accent"
                        >
                          {study.liveLabel}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </dd>
                    </>
                  )}
                  {study.source && (
                    <>
                      <dt className="label text-muted">Source</dt>
                      <dd>
                        <a
                          href={study.source}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline inline-flex items-center gap-1.5 text-muted hover:text-ink"
                        >
                          GitHub
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </dd>
                    </>
                  )}
                </div>
                {study.sourceNote && <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted">{study.sourceNote}</p>}
              </dl>
            </div>
          </header>

          <Reveal>
            <div className="shell">
              <MediaSettle
                className="rounded-2xl border border-line"
                // Paired with the card that opened this page: the browser morphs
                // one into the other where view transitions are supported.
                style={{ viewTransitionName: `cover-${study.slug}` } as CSSProperties}
              >
                <picture className="block">
                  <source
                    type="image/avif"
                    srcSet={avifSrcSet(study.cover.src)}
                    sizes="(min-width: 1280px) 1152px, 92vw"
                  />
                  <source
                    type="image/webp"
                    srcSet={webpSrcSet(study.cover.src)}
                    sizes="(min-width: 1280px) 1152px, 92vw"
                  />
                  <img
                    src={study.cover.src}
                    alt={study.cover.alt}
                    width={coverWidth}
                    height={coverHeight}
                    decoding="async"
                    style={{ backgroundColor: colorOf(study.cover.src) }}
                    className="block w-full object-cover"
                  />
                </picture>
              </MediaSettle>
            </div>
          </Reveal>

          <section className="shell py-20 md:py-28">
            <Reveal>
              <SectionLabel index="01">What the build involved</SectionLabel>
            </Reveal>

            <div className="mt-12 divide-y divide-line border-t border-line">
              {study.sections.map((section, index) => (
                <Reveal key={section.title}>
                  <div className="grid gap-5 py-9 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                      <p className="label text-accent">{String(index + 1).padStart(2, '0')}</p>
                      <h2 className="mt-3 font-display text-xl leading-snug text-ink">{section.title}</h2>
                    </div>
                    <p className="text-sm leading-relaxed text-muted md:col-span-8">{section.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="border-y border-line bg-surface/50">
            <div className="shell py-20 md:py-24">
              <Reveal>
                <SectionLabel index="02">What it left behind</SectionLabel>
              </Reveal>

              <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
                <Reveal>
                  <h2 className="font-display text-2xl leading-snug text-ink">Outcome</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{study.outcome}</p>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 className="font-display text-2xl leading-snug text-ink">Another pass</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{study.hindsight}</p>
                </Reveal>
              </div>

              {study.legacy && (
                <Reveal>
                  <div className="mt-12 grid gap-4 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
                    <p className="label text-accent md:col-span-3">Earlier versions</p>
                    <div className="md:col-span-9">
                      <p className="font-display text-xl leading-snug text-ink">{study.legacy.title}</p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{study.legacy.note}</p>
                      {study.legacy.href && (
                        <Link
                          href={study.legacy.href}
                          className="label link-underline mt-4 inline-flex items-center gap-1.5 text-ink hover:text-accent"
                        >
                          The next version
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </section>

          {study.shots && study.shots.length > 0 && (
            <section className="shell pb-20 md:pb-28">
              <Reveal>
                <SectionLabel index="03">Inside the product</SectionLabel>
              </Reveal>

              <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-start">
                {study.shots.map((shot, index) => {
                  const [width, height] = sizeOf(shot.src)
                  return (
                    <Reveal key={shot.src}>
                      <figure>
                        <button
                          type="button"
                          onClick={() => setOpenShot(index)}
                          aria-label={`Open screenshot: ${shot.alt}`}
                          className="group block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          <MediaSettle className="rounded-2xl border border-line">
                            <picture className="block">
                              <source
                                type="image/avif"
                                srcSet={avifSrcSet(shot.src)}
                                sizes="(min-width: 768px) 44vw, 92vw"
                              />
                              <source
                                type="image/webp"
                                srcSet={webpSrcSet(shot.src)}
                                sizes="(min-width: 768px) 44vw, 92vw"
                              />
                              <img
                                src={shot.src}
                                alt={shot.alt}
                                width={width}
                                height={height}
                                loading="lazy"
                                decoding="async"
                                style={{ backgroundColor: colorOf(shot.src) }}
                                className="block w-full"
                              />
                            </picture>
                          </MediaSettle>
                        </button>
                        <figcaption className="mt-4 text-sm leading-relaxed text-muted">{shot.caption}</figcaption>
                      </figure>
                    </Reveal>
                  )
                })}
              </div>
              <p className="label mt-10 text-muted">Click any screenshot to view it full size</p>
            </section>
          )}

          <nav
            aria-label="Case study"
            className="shell flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <Link
              href={`/work/${previous.slug}`}
              className="label link-underline inline-flex items-center gap-2 text-muted hover:text-accent"
            >
              <span aria-hidden>←</span> {previous.title}
            </Link>
            <Link
              href={`/work/${next.slug}`}
              className="label link-underline inline-flex items-center gap-2 text-muted hover:text-accent sm:text-right"
            >
              {next.title} <span aria-hidden>→</span>
            </Link>
          </nav>

          <section className="border-y border-line bg-surface/50">
            <div className="shell grid gap-6 py-14 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <p className="label text-muted">Next case study</p>
                <p className="mt-3 font-display text-2xl leading-snug text-ink">{next.title}</p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{next.summary}</p>
              </div>
              <div className="flex flex-wrap gap-4 md:col-span-5 md:justify-end">
                <Link
                  href={`/work/${next.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-white"
                >
                  Read it
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/#work"
                  className="label inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-muted hover:text-ink"
                >
                  All work
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Footer />

      {study.shots && openShot !== null && (
        <Lightbox shots={study.shots} index={openShot} onClose={() => setOpenShot(null)} onNavigate={setOpenShot} />
      )}
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: caseStudies.map((study) => ({ params: { slug: study.slug } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = String(params?.slug)
  const study = getCaseStudy(slug)

  if (!study) return { notFound: true }

  const next = getNextCaseStudy(slug) ?? study
  const previous = getPreviousCaseStudy(slug) ?? study

  return {
    props: {
      study,
      next: { slug: next.slug, title: next.title, summary: next.summary },
      previous: { slug: previous.slug, title: previous.title },
    },
  }
}
