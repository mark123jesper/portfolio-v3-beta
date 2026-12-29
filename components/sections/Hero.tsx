import CounterDrift from '@/components/CounterDrift'
import Horizon from '@/components/Horizon'
import { Reveal } from '@/components/ui'
import HeroHeadline from '@/components/sections/HeroHeadline'
import ProfileStage from '@/components/three/ProfileStage'
import SocialLinks from '@/components/SocialLinks'
import { site, stats } from '@/lib/site'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-24 md:pb-12 md:pt-32">
        <div className="grid flex-1 items-center gap-4 md:grid-cols-12 md:gap-6">
          <div className="relative z-10 md:col-span-7 lg:col-span-6">
            <HeroHeadline />

            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:mt-7">
                I build web interfaces with React, Next.js and Tailwind CSS, from first sketch to deployed build.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-9">
                <a href="#work" className="btn btn-primary">
                  View selected work
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-line">
                  Get in touch
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative z-0 -mt-10 md:col-span-5 md:col-start-8 md:mt-0 lg:col-span-6 lg:col-start-7">
            <div className="relative mx-auto aspect-square w-[min(80vw,560px)] md:absolute md:right-[-18vw] md:top-1/2 md:w-[min(66vw,900px)] md:max-w-none md:-translate-y-1/2">
              <Horizon>
                <CounterDrift className="relative h-full w-full" distance={22}>
                  <ProfileStage />
                </CounterDrift>
              </Horizon>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 grid gap-5 border-t border-line pt-5 md:mt-12 md:gap-6 md:items-end md:pt-6">
          <Reveal delay={0.1} className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-6">
              <SocialLinks />
              <a href="#about" className="label text-muted transition-colors hover:text-accent">
                Scroll to explore
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-7">
            <dl className="grid grid-cols-3 gap-2 sm:gap-3 md:ml-auto md:max-w-xl">
              {stats.map((stat) => (
                <div key={stat.label} className="glass relative overflow-hidden rounded-2xl px-4 py-3 md:py-4">
                  <dt className="label text-[10px] text-muted">{stat.label}</dt>
                  <dd className="mt-2 font-display text-2xl font-semibold leading-none tracking-tight text-ink sm:text-3xl">
                    {stat.value}
                  </dd>
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className="absolute bottom-3 right-3 h-4 w-4 text-accent/70"
                    fill="none"
                  >
                    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1" opacity="0.25" />
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeDasharray="18 50"
                      strokeLinecap="round"
                      transform="rotate(-90 10 10)"
                    />
                    <circle cx="10" cy="10" r="1.4" fill="currentColor" />
                  </svg>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
