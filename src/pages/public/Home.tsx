import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CtaBand, Label, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { PRODUCTS } from '../../lib/products';
import { LOCATIONS } from '../../lib/locations';
import { ENGAGEMENT_STEPS, SERVICES } from '../../lib/services';

const PLATFORMS = [
  'Microsoft 365', 'Google Workspace', 'Microsoft Azure', 'AWS',
  'Entra ID', 'Intune', 'SharePoint', 'Teams', 'Essential Eight',
];

const HERO_FACTS = [
  { term: 'Offices', detail: LOCATIONS.map(location => location.city).join(' · ') },
  { term: 'Practice areas', detail: 'IT · Security · Cloud · Network · AI · Software' },
  { term: 'Our own products', detail: PRODUCTS.map(product => product.name.replace('SynapVex ', '')).join(' · ') },
];

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 pt-[72px] text-white">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <img src="/images/company/digital-ecosystem.webp" alt="" className="sx-render h-full w-full object-cover object-[62%_50%] md:object-center" />
          <div className="absolute inset-0 bg-ink-950/55 md:hidden" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-16 sm:px-8">
          <Reveal className="max-w-3xl">
            <Label className="text-brass-300">SynapVex Technologies</Label>
            <h1 className="mt-7 text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-[5.25rem]">
              Technology run by one accountable team.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
              We manage, secure and modernise the systems organisations depend on:
              IT support, cybersecurity, cloud, networks, AI and software.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="sx-btn sx-btn-light">Talk to our team <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="sx-btn sx-btn-ghost">Explore services</Link>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
          <Reveal delay={150}>
            <dl className="sx-glass grid divide-y divide-white/10 rounded-2xl md:grid-cols-3 md:divide-x md:divide-y-0">
              {HERO_FACTS.map(fact => (
                <div key={fact.term} className="px-6 py-5">
                  <dt className="sx-label text-slate-400">{fact.term}</dt>
                  <dd className="mt-2 text-sm font-medium text-white sm:text-[0.9375rem]">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Label className="text-brass-600">What we do</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Six practice areas. One point of contact.</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-600">
              Most organisations juggle a helpdesk provider, a security consultant, a cloud reseller and a developer.
              We bring them under one roof, so nothing falls between suppliers.
            </p>
            <Link to="/services" className="sx-btn sx-btn-dark mt-9">All services <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>

          <ul className="border-t border-ink-900/15">
            {SERVICES.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={index * 50} className="border-b border-ink-900/15">
                <Link to={`/services/${service.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-7 sm:gap-7 sm:py-8">
                  <service.icon className="mt-1 h-6 w-6 text-ink-600 transition-colors group-hover:text-brass-500" strokeWidth={1.5} />
                  <span>
                    <span className="block font-grotesk text-xl font-medium tracking-tight text-ink-900 sm:text-2xl">{service.name}</span>
                    <span className="mt-2 block max-w-lg text-[0.9375rem] leading-7 text-slate-600">{service.summary}</span>
                  </span>
                  <ArrowUpRight className="mt-1.5 h-5 w-5 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Academy */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right" className="relative overflow-hidden rounded-3xl bg-paper-dim">
            <img src="/images/company/mission-compass.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <span className="sx-label absolute left-5 top-5 rounded-full bg-ink-950 px-3.5 py-2 text-white">New</span>
          </Reveal>
          <Reveal>
            <Label className="text-brass-600">SynapVex Technology Academy</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Keep your people as current as your systems.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our subscription learning service for teams. Practical training in AI, security awareness,
              cloud and the modern workplace, taught by the people who do this work every day.
            </p>
            <Link to="/academy" className="sx-btn sx-btn-dark mt-9">About the Academy <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Platforms */}
      <section className="border-y border-ink-900/10 bg-paper py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-12">
          <p className="sx-label shrink-0 text-slate-500">Platforms and frameworks we work in</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {PLATFORMS.map(platform => (
              <li key={platform} className="font-grotesk text-lg font-medium tracking-tight text-ink-700">{platform}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Products */}
      <section className="relative isolate bg-ink-900 py-24 text-white sm:py-32">
        <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Label className="text-brass-300">Products</Label>
              <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">We build and operate our own software.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                It keeps us honest. The standards we apply to client work are the ones our own platforms have to live up to in production.
              </p>
            </div>
            <Link to="/products" className="sx-btn sx-btn-ghost shrink-0 self-start lg:self-auto">All products <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => {
              const live = product.status === 'live';
              const body = (
                <>
                  <div className="flex items-center justify-between">
                    <product.icon className="h-7 w-7 text-brass-300" strokeWidth={1.5} />
                    <span className={`sx-label flex items-center gap-2 ${live ? 'text-emerald-300' : 'text-slate-400'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                      {live ? 'Live' : 'In development'}
                    </span>
                  </div>
                  <h3 className="mt-10 text-2xl">{product.name}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-7 text-slate-300">{product.description}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    {live ? 'Open product' : 'Ask about the roadmap'}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </>
              );
              const className = 'sx-glass group flex h-full flex-col rounded-2xl p-7 transition-colors hover:border-white/30 sm:p-8';
              return (
                <Reveal key={product.key} delay={index * 80}>
                  {live && product.href && product.external
                    ? <a href={product.href} target="_blank" rel="noopener noreferrer" className={className}>{body}</a>
                    : <Link to={live && product.href ? product.href : '/contact'} className={className}>{body}</Link>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-600">How we work</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">No surprises. Everything in writing.</h2>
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

      <CtaBand />
    </SiteShell>
  );
}
