import TextReveal from '@/components/TextReveal'
import { Reveal, SocialIcon } from '@/components/ui'
import { site, socials } from '@/lib/site'

export default function Contact() {
  return (
    <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden">
      <div className="shell py-24 md:py-32">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <TextReveal
              as="h2"
              accent={['email']}
              className="font-display text-[clamp(2.3rem,5.2vw,3.9rem)] font-light leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Open to work. Email is fastest.
            </TextReveal>

            <Reveal delay={0.08}>
              <a
                href={`mailto:${site.email}`}
                className="mt-9 inline-flex items-center gap-3 border-b border-ink/25 pb-2 font-display text-2xl text-ink transition-colors hover:border-accent hover:text-accent md:text-3xl"
              >
                {site.email}
              </a>
            </Reveal>
          </div>

          <div className="md:col-span-5 md:pl-8">
            <Reveal delay={0.1}>
              <p className="label text-muted">Elsewhere</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex items-center gap-3 text-sm text-ink">
                        <SocialIcon name={social.label} className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                        {social.label}
                      </span>
                      <span className="text-xs text-muted">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted">Based in {site.location}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
