import Link from 'next/link'

import TextReveal from '@/components/TextReveal'
import { Reveal, Tag, ArrowUpRight } from '@/components/ui'
import WorkSpotlightLazy from '@/components/sections/WorkSpotlightLazy'
import { clientWork, featuredProjects, moreProjects, type Project, type ProjectLegacy } from '@/lib/site'
import { avifSrcSet, colorOf, sizeOf, webpSrcSet } from '@/lib/images'

const spotlight = featuredProjects.filter((project) => project.caseStudy).slice(0, 3)
const spotlightTitles = new Set(spotlight.map((project) => project.title))
// The two source-aggregating products sit below all client work, at the end.
const lateTitles = new Set(['Inkroll', 'Looking Glass'])
const gridProjects = featuredProjects.filter(
  (project) => !spotlightTitles.has(project.title) && !lateTitles.has(project.title),
)
const lateProjects = featuredProjects.filter((project) => lateTitles.has(project.title))
const totalProjects = featuredProjects.length + clientWork.length + moreProjects.length

function ProjectGrid({ projects, className = 'mt-16' }: { projects: Project[]; className?: string }) {
  return (
    <div className={`${className} grid gap-6 md:grid-cols-2 md:gap-8`}>
      {projects.map((project, index) => {
        const href = project.live ?? project.source
        const media = (
          <picture>
            <source type="image/avif" srcSet={avifSrcSet(project.image)} sizes="(min-width: 768px) 44vw, 92vw" />
            <source type="image/webp" srcSet={webpSrcSet(project.image)} sizes="(min-width: 768px) 44vw, 92vw" />
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={sizeOf(project.image)[0]}
              height={sizeOf(project.image)[1]}
              loading="lazy"
              decoding="async"
              style={{ backgroundColor: colorOf(project.image) }}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          </picture>
        )

        return (
          <Reveal key={project.title} delay={index % 2 === 0 ? 0 : 0.08} className="h-full">
            <article className="glass group flex h-full flex-col rounded-3xl p-5 md:p-6">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  {media}
                </a>
              ) : (
                <div className="block overflow-hidden rounded-2xl border border-line bg-surface">{media}</div>
              )}

              <div className="mt-5 flex items-start justify-between gap-6">
                <h3 className="display text-xl leading-tight md:text-2xl">
                  {project.caseStudy ? (
                    <Link href={project.caseStudy} className="transition-colors hover:text-accent">
                      {project.title}
                    </Link>
                  ) : (
                    project.title
                  )}
                </h3>
                <span className="label mt-1 shrink-0 text-muted">{project.year}</span>
              </div>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{project.description}</p>
              <UseCases items={project.useCases} />

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-5 pt-5">
                {project.caseStudy && (
                  <Link href={project.caseStudy} className="label link-underline inline-block text-accent hover:text-ink">
                    Case study
                  </Link>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="label link-underline inline-flex items-center gap-1.5 text-beam"
                  >
                    Live site
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noreferrer"
                    className="label link-underline inline-flex items-center gap-1.5 text-muted hover:text-ink"
                  >
                    Source
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
              {project.legacy && <Legacy entry={project.legacy} boxed />}
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

function UseCases({ items }: { items: string[] }) {
  return (
    <div className="mt-3">
      <p className="label text-muted">Used for</p>
      <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted">{items.join(' · ')}</p>
    </div>
  )
}

function Legacy({ entry, boxed }: { entry: ProjectLegacy; boxed?: boolean }) {
  return (
    <div className={boxed ? 'mt-5 rounded-2xl border border-line bg-surface/60 p-4' : 'mt-3 rounded-xl border border-line p-3'}>
      <p className="label text-accent">Legacy</p>
      <p className="mt-1.5 text-sm font-medium text-ink">{entry.title}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted">{entry.note}</p>
      {entry.href && (
        <Link href={entry.href} className="label link-underline mt-3 inline-block text-ink hover:text-accent">
          The next version
        </Link>
      )}
    </div>
  )
}

export default function Work() {
  return (
    <section id="work" className="relative isolate scroll-mt-24 overflow-hidden border-t border-line">
      <div className="shell py-24 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <TextReveal
            as="h2"
            accent={['production.']}
            className="display max-w-3xl text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[0.95]"
          >
            Things I’ve built, from bootcamp to production.
          </TextReveal>
          <Reveal delay={0.08}>
            <div className="md:text-right">
              <p className="max-w-xs text-sm leading-relaxed text-muted md:ml-auto">
                Personal and client projects, from plain HTML through to React, Next.js and Laravel.
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted md:ml-auto">
                {totalProjects} in all: {featuredProjects.length} featured, {clientWork.length} client builds at Fligno,{' '}
                {moreProjects.length} experiments.
              </p>
              <Link href="/work" className="label link-underline mt-4 inline-block text-accent hover:text-ink">
                All case studies
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <WorkSpotlightLazy projects={spotlight} />
        </Reveal>

        <ProjectGrid projects={gridProjects} />

        <Reveal>
          <div className="mt-24">
            <h3 className="display text-2xl">More experiments</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {moreProjects.map((project) => {
                const href = project.live ?? project.source
                const media = (
                  <picture>
                    <source
                      type="image/avif"
                      srcSet={avifSrcSet(project.image)}
                      sizes="(min-width: 768px) 15vw, 92vw"
                    />
                    <source
                      type="image/webp"
                      srcSet={webpSrcSet(project.image)}
                      sizes="(min-width: 768px) 15vw, 92vw"
                    />
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={sizeOf(project.image)[0]}
                      height={sizeOf(project.image)[1]}
                      loading="lazy"
                      decoding="async"
                      style={{ backgroundColor: colorOf(project.image) }}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </picture>
                )

                return (
                  <li key={project.title}>
                    <div className="grid gap-4 py-6 md:grid-cols-12 md:items-start md:gap-6">
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="block overflow-hidden rounded-xl border border-line bg-surface md:col-span-2"
                        >
                          {media}
                        </a>
                      ) : (
                        <div className="block overflow-hidden rounded-xl border border-line bg-surface md:col-span-2">
                          {media}
                        </div>
                      )}
                      <div className="md:col-span-6">
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="display link-underline text-lg leading-tight hover:text-accent"
                          >
                            {project.title}
                          </a>
                        ) : (
                          <span className="display text-lg leading-tight">{project.title}</span>
                        )}
                        <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
                        {project.note && <p className="mt-1 text-xs text-muted">{project.note}</p>}
                        <UseCases items={project.useCases} />
                        {project.legacy && <Legacy entry={project.legacy} />}
                      </div>
                      <div className="flex flex-wrap gap-1.5 md:col-span-3 md:pt-1">
                        {project.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noreferrer"
                          className="label inline-flex items-center gap-1 text-muted hover:text-accent md:col-span-1 md:justify-end"
                          aria-label={`${project.title} source code`}
                        >
                          Code
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="glass mt-20 rounded-[2rem] p-6 md:p-10">
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
              <h3 className="display text-2xl">Client work at Fligno</h3>
              <p className="label text-muted">No public links</p>
            </div>
            <ul className="mt-7 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {clientWork.map((project) => (
                <li key={project.title} className="border-t border-line pt-5">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-ink">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.description}</p>
                  <UseCases items={project.useCases} />
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  {project.legacy && <Legacy entry={project.legacy} />}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-24">
            <h3 className="display text-2xl">More product builds</h3>
            <ProjectGrid projects={lateProjects} className="mt-6" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
