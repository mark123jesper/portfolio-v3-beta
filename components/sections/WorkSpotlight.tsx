'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { ArrowUpRight, Tag } from '@/components/ui'
import { EASE_OUT as EASE } from '@/lib/motion'
import { avifSrcSet, colorOf, sizeOf, webpSrcSet } from '@/lib/images'
import type { Project } from '@/lib/site'

/**
 * The featured build switcher: one large project at a time with a row of
 * circular numbered thumbnails that really move between the three builds.
 * Content fades and rises on change, or swaps without motion when the reader
 * asks for less.
 */
export default function WorkSpotlight({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const project = projects[index]

  if (!project) return null

  const [width, height] = sizeOf(project.image)
  const count = String(index + 1).padStart(2, '0')
  const total = String(projects.length).padStart(2, '0')

  const body = (
    <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
      <div className="md:col-span-7">
        <a
          href={project.live ?? project.source}
          target="_blank"
          rel="noreferrer"
          className="group block overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <picture>
            <source type="image/avif" srcSet={avifSrcSet(project.image)} sizes="(min-width: 768px) 52vw, 92vw" />
            <source type="image/webp" srcSet={webpSrcSet(project.image)} sizes="(min-width: 768px) 52vw, 92vw" />
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              style={{ backgroundColor: colorOf(project.image) }}
              className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </picture>
        </a>
      </div>

      <div className="md:col-span-5">
        <p className="label text-accent">
          {count} / {total}
        </p>
        <h3 className="display mt-4 text-[clamp(1.9rem,3.4vw,3rem)] leading-[0.95]">
          {project.caseStudy ? (
            <Link href={project.caseStudy} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-6">
          <p className="label text-muted">Used for</p>
          <ul className="mt-3 space-y-2">
            {project.useCases.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.caseStudy && (
            <Link href={project.caseStudy} className="btn btn-primary">
              Read case study
            </Link>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-line text-beam">
              Live site
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
          {project.source && (
            <a href={project.source} target="_blank" rel="noreferrer" className="btn btn-line">
              Source
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="glass mt-14 rounded-[2rem] p-5 md:p-8">
      {reduce ? (
        body
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {body}
          </motion.div>
        </AnimatePresence>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div role="group" aria-label="Featured projects" className="flex items-center gap-3">
          {projects.map((item, position) => {
            const active = position === index
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setIndex(position)}
                aria-pressed={active}
                aria-label={`Show ${item.title}`}
                className={`relative flex h-12 min-w-12 items-center justify-center overflow-hidden rounded-full border px-4 transition-all duration-300 ${
                  active
                    ? 'border-accent text-ink shadow-[0_0_0_4px_rgb(var(--accent)/0.16)]'
                    : 'border-line text-muted hover:border-accent/60 hover:text-ink'
                }`}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                  style={{ backgroundImage: `url(${item.image})`, opacity: active ? 0.85 : 0.4 }}
                />
                <span aria-hidden className="absolute inset-0 bg-paper/80" />
                <span className="relative font-display text-[11px] font-semibold uppercase tracking-[0.12em]">
                  {item.title}
                </span>
              </button>
            )
          })}
        </div>
        <p className="label text-muted">Featured work</p>
      </div>
    </div>
  )
}
