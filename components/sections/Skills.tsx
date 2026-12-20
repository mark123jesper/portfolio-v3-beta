import TextReveal from '@/components/TextReveal'
import { Reveal } from '@/components/ui'
import { skillGroups } from '@/lib/site'

export default function Skills() {
  return (
    <section id="skills" className="relative isolate scroll-mt-24 overflow-hidden border-t border-line">
      <div className="shell py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <TextReveal
              as="h2"
              accent={['use.']}
              className="display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[0.95]"
            >
              Tools I use.
            </TextReveal>
          </div>

          <div className="grid gap-4 md:col-span-8 sm:grid-cols-2 md:gap-6">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.05} className="h-full">
                <div className="glass h-full rounded-3xl p-6">
                  <h3 className="display text-base tracking-[0.02em]">{group.title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
