#!/usr/bin/env node
/**
 * Writes public/sitemap.xml before `next build`.
 *
 * The site is a static export served by Cloudflare Pages, so there is no
 * server to answer /sitemap.xml at request time. The dates come from
 * lib/case-studies.ts and lib/site.ts, which `npm run lastmod` keeps current.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const siteSource = readFileSync(join(root, 'lib', 'site.ts'), 'utf8')
const siteUrl = siteSource.match(/url:\s*'(https?:\/\/[^']+)'/)?.[1]
const siteUpdated = siteSource.match(/\bupdated:\s*'(\d{4}-\d{2}-\d{2})'/)?.[1]
if (!siteUrl || !siteUpdated) {
  console.error('Could not read site.url or site.updated from lib/site.ts')
  process.exit(1)
}

const caseSource = readFileSync(join(root, 'lib', 'case-studies.ts'), 'utf8')
const studies = [...caseSource.matchAll(/slug:\s*'([^']+)',\s*\n\s*updated:\s*'(\d{4}-\d{2}-\d{2})'/g)].map(
  (match) => ({ slug: match[1], updated: match[2] }),
)
if (studies.length === 0) {
  console.error('Could not read any case studies from lib/case-studies.ts')
  process.exit(1)
}

const newestStudy = studies.reduce((latest, study) => (study.updated > latest ? study.updated : latest), '')

// The home page carries every card, so it is as fresh as the newest case study or the site copy.
const homeLastmod = [newestStudy, siteUpdated].reduce((latest, date) => (date > latest ? date : latest), '')

const entry = (path, changefreq, priority, lastmod) =>
  `  <url><loc>${siteUrl}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`

const urls = [
  entry('/', 'monthly', '1.0', homeLastmod),
  entry('/work', 'monthly', '0.8', newestStudy),
  entry('/resume', 'yearly', '0.6', siteUpdated),
  entry('/motion', 'yearly', '0.6', siteUpdated),
  ...studies.map((study) => entry(`/work/${study.slug}`, 'yearly', '0.7', study.updated)),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
  '\n',
)}\n</urlset>\n`

writeFileSync(join(root, 'public', 'sitemap.xml'), xml)
console.log(`Sitemap: ${urls.length} URLs written to public/sitemap.xml`)
