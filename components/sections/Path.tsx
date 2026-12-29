import TextReveal from '@/components/TextReveal'
import { Reveal } from '@/components/ui'
import { education, experience } from '@/lib/site'

export default function Path() {
  return (
    <section id="path" className="relative isolate scroll-mt-24 overflow-hidden border-t border-line">
      <div className="shell py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <TextReveal
              as="h2"
              accent={['worked.']}
              className="display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[0.95]"
            >
              Where I have worked.
            </TextReveal>
          </div>

          <div className="md:col-span-8">
            <div className="border-t border-line">
              {experience.map((job, index) => (
                <Reveal key={`${job.company}-${job.period}`} delay={index * 0.04}>
                  <div className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                    <p className="label pt-1 text-muted md:col-span-3">{job.period}</p>
                    <div className="md:col-span-9">
                      <h3 className="display text-xl leading-tight md:text-2xl">{job.role}</h3>
                      <p className="mt-1 text-sm text-accent">{job.company}</p>
                      <p className="mt-1 text-xs text-muted">{job.location}</p>
                      {job.note && <p className="mt-1 text-xs text-muted">{job.note}</p>}
                      <ul className="mt-4 space-y-2">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                            <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent/80" aria-hidden />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h3 className="label mt-14 text-muted">Education</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {education.map((item) => (
                  <div key={`${item.title}-${item.period}`} className="glass rounded-2xl p-5">
                    <p className="label text-muted">{item.period}</p>
                    <h4 className="mt-3 text-sm font-medium leading-snug text-ink">{item.title}</h4>
                    <p className="mt-1.5 text-sm text-muted">{item.school}</p>
                    <p className="mt-1 text-xs text-muted">{item.location}</p>
                    {item.note && <p className="mt-2 text-xs text-muted">{item.note}</p>}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
