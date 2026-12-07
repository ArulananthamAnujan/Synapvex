import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CtaBand, Label, PageHero, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { ENGAGEMENT_STEPS, SERVICES, getService } from '../../lib/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const others = SERVICES.filter(other => other.slug !== service.slug);
  const single = service.groups.length === 1;

  return (
    <SiteShell>
      <PageHero label="Services" title={service.name} lead={service.summary}>
        <Link to="/contact" className="sx-btn sx-btn-light">Discuss this service <ArrowRight className="h-4 w-4" /></Link>
        <Link to="/services" className="sx-btn sx-btn-ghost">All services</Link>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Label className="text-brass-600">Overview</Label>
            <p className="mt-6 font-grotesk text-2xl leading-[1.4] tracking-tight text-ink-900 sm:text-[1.75rem]">{service.intro}</p>
            {service.platforms && (
              <div className="mt-10">
                <p className="sx-label text-slate-500">We work with</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.platforms.map(platform => (
                    <li key={platform} className="rounded-full border border-ink-900/15 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-800">{platform}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <div className={single ? '' : 'space-y-6'}>
            {service.groups.map((group, index) => (
              <Reveal key={group.title} delay={index * 80} className="rounded-2xl border border-ink-900/10 bg-white p-7 sm:p-9">
                <h2 className="text-2xl">{group.title}</h2>
                <ul className="mt-6 divide-y divide-ink-900/10 border-t border-ink-900/10">
                  {group.items.map(item => (
                    <li key={item} className="flex gap-4 py-4 text-base leading-7 text-ink-800">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-brass-500" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-600">How an engagement runs</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">From first conversation to ongoing support.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 80} className="border-t-2 border-ink-900 pt-6">
                <span className="sx-label text-brass-600">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-7 text-slate-600">{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Label className="text-brass-600">Other services</Label>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-5">
            {others.map(other => (
              <li key={other.slug}>
                <Link to={`/services/${other.slug}`} className="group flex h-full flex-col justify-between gap-10 bg-white p-6 transition-colors hover:bg-paper">
                  <other.icon className="h-6 w-6 text-ink-600" strokeWidth={1.5} />
                  <span className="flex items-end justify-between gap-3 font-grotesk text-lg font-medium leading-6 tracking-tight text-ink-900">
                    {other.name}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-ink-900" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
