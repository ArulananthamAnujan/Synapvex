import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CtaBand, Label, PageHero, ProcessSteps, SectionHeading, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { ENGAGEMENT_STEPS, SERVICES, getService } from '../../lib/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/services" replace />;

  const { theme } = service;
  const others = SERVICES.filter(other => other.slug !== service.slug);
  const itemTotal = service.groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <SiteShell>
      <PageHero
        label="Services"
        title={service.name}
        lead={service.summary}
        wash={theme.wash}
        badge={
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${theme.tile}`}><service.icon className="h-5 w-5" /></span>
            <p className="text-sm font-semibold leading-5 text-slate-900">{itemTotal} capabilities<br /><span className="font-normal text-slate-500">in this practice</span></p>
          </div>
        }
      >
        <Link to="/contact" className={`sx-btn bg-gradient-to-r text-white shadow-lg ${theme.gradient}`}>Discuss this service <ArrowRight className="h-4 w-4" /></Link>
        <Link to="/services" className="sx-btn sx-btn-outline">All services</Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Label className={`${theme.soft} ${theme.text}`}>Overview</Label>
            <p className="mt-6 font-grotesk text-2xl font-medium leading-[1.45] tracking-tight text-[#0d1640]">{service.intro}</p>
            {service.platforms && (
              <div className="mt-9">
                <p className="sx-label text-slate-500">We work with</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {service.platforms.map(platform => (
                    <li key={platform} className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${theme.soft} ${theme.text}`}>{platform}</li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <div className="space-y-6">
            {service.groups.map((group, index) => (
              <Reveal key={group.title} delay={index * 80} className="sx-card relative overflow-hidden p-7 sm:p-9">
                <span className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${theme.gradient}`} aria-hidden="true" />
                <h2 className="text-2xl">{group.title}</h2>
                <ul className="mt-5 grid gap-3">
                  {group.items.map(item => (
                    <li key={item} className="flex items-start gap-3.5 text-base leading-7 text-slate-700">
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${theme.tile}`}><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How an engagement runs" labelClass="bg-white text-violet-700 shadow-sm" title="From first conversation to ongoing support." />
          <ProcessSteps steps={ENGAGEMENT_STEPS} ring="ring-[#f4f6ff]" />
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-3xl">Other services</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map(other => (
              <li key={other.slug}>
                <Link to={`/services/${other.slug}`} className={`sx-card group flex h-full flex-col gap-5 p-5 ${other.theme.border}`}>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${other.theme.tile}`}><other.icon className="h-5 w-5" /></span>
                  <span className="font-grotesk text-lg font-semibold leading-6 tracking-tight text-[#0d1640]">{other.name}</span>
                  <ArrowRight className={`mt-auto h-4 w-4 transition-transform group-hover:translate-x-1 ${other.theme.text}`} />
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
