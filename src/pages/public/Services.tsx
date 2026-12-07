import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CtaBand, Label, PageHero, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { ENGAGEMENT_STEPS, SERVICES } from '../../lib/services';

export default function Services() {
  return (
    <SiteShell>
      <PageHero
        label="Services"
        title="Everything your technology needs, from one team."
        lead="Six practice areas that cover the full life of your systems: running them day to day, keeping them secure, moving them to the cloud, and putting AI and custom software to work."
      >
        <Link to="/contact" className="sx-btn sx-btn-light">Discuss your needs <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {SERVICES.map((service, index) => {
              const items = service.groups.flatMap(group => group.items);
              return (
                <Reveal key={service.slug} delay={(index % 2) * 80}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-ink-900/10 bg-white p-7 transition-all duration-300 hover:border-ink-900/40 hover:shadow-[0_30px_60px_-40px_rgba(7,16,31,0.5)] sm:p-9"
                  >
                    <div className="flex items-start justify-between">
                      <service.icon className="h-8 w-8 text-ink-700" strokeWidth={1.25} />
                      <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                    </div>
                    <h2 className="mt-8 text-2xl sm:text-[1.75rem]">{service.name}</h2>
                    <p className="mt-3 text-[0.9375rem] leading-7 text-slate-600">{service.summary}</p>
                    <ul className="mt-7 space-y-2.5 border-t border-ink-900/10 pt-6">
                      {items.slice(0, 4).map(item => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                          <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-brass-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {items.length > 4 && (
                      <p className="mt-4 text-sm font-medium text-slate-500">and {items.length - 4} more</p>
                    )}
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <Label className="text-brass-600">Also from SynapVex</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">The Technology Academy.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              A subscription learning service that builds your team's capability in AI, security and the tools they use every day.
              It pairs naturally with any of the services above.
            </p>
            <Link to="/academy" className="sx-btn sx-btn-dark mt-9">About the Academy <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal direction="left" className="overflow-hidden rounded-3xl">
            <img src="/images/company/mission-compass.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      <section className="relative isolate bg-ink-900 py-20 text-white sm:py-28">
        <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-300">How an engagement runs</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">The same discipline, whichever service you start with.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 80} className="border-t border-white/25 pt-6">
                <span className="sx-label text-brass-300">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-7 text-slate-300">{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
