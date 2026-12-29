import TextReveal from '@/components/TextReveal'
import { Reveal } from '@/components/ui'
import { facts, site } from '@/lib/site'

export default function About() {
  return (
    <section id="about" className="relative isolate scroll-mt-24 overflow-hidden border-t border-line">
      <div className="shell grid gap-12 py-24 md:grid-cols-12 md:gap-10 md:py-32">
        <div className="md:col-span-4">
          <TextReveal
            as="h2"
            accent={['interfaces.']}
            className="display text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[0.95]"
          >
            From field engineering to interfaces.
          </TextReveal>
        </div>

        <div className="md:col-span-8">
          <Reveal delay={0.06}>
            <div className="max-w-2xl space-y-5 text-[15px] leading-[1.75] text-muted">
              <p>
                I started as an <span className="text-ink">electrical engineer</span>, working on site surveys,
                power upgrades and equipment commissioning. I moved into software in 2021.
              </p>
              <p>
                Since then I have built web applications with React. Two years at{' '}
                <span className="text-ink">Fligno Software Philippines</span> took me through fintech products used by
                merchants, alongside personal and bootcamp projects. I live in {site.location} and work under the{' '}
                {site.siteName} name. Currently I am building Everly, a wedding planner, and LIB, a Bible PWA.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="glass mt-10 grid gap-x-8 gap-y-6 rounded-3xl p-6 sm:grid-cols-2 md:p-8">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label text-muted">{fact.label}</dt>
                  <dd className="mt-2 text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
