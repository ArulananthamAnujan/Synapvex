import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, GraduationCap, MapPin } from 'lucide-react';
import { CtaBand, Label, ProcessSteps, SectionHeading, SiteShell } from '../../components/site/Site';
import ServiceCard from '../../components/site/ServiceCard';
import Reveal from '../../components/ui/Reveal';
import { PRODUCTS } from '../../lib/products';
import { LOCATIONS } from '../../lib/locations';
import { ENGAGEMENT_STEPS, SERVICES } from '../../lib/services';

const PLATFORMS = [
  'Microsoft 365', 'Google Workspace', 'Microsoft Azure', 'AWS',
  'Entra ID', 'Intune', 'SharePoint', 'Teams', 'Essential Eight',
];

const ACADEMY_TOPICS = ['AI at work', 'Security awareness', 'Cloud and modern workplace', 'IT support practice'];

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="sx-mesh relative isolate overflow-hidden pt-[72px]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <Label className="bg-white text-blue-700 shadow-sm">SynapVex Technologies</Label>
            <h1 className="mt-6 text-[2.75rem] leading-[1.03] sm:text-6xl lg:text-[4.5rem]">
              Technology run by <span className="sx-gradient-text">one accountable team.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
              We manage, secure and modernise the systems organisations depend on:
              IT support, cybersecurity, cloud, networks, AI and software.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="sx-btn sx-btn-primary">Talk to our team <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="sx-btn sx-btn-outline">Explore services</Link>
            </div>
            <p className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 text-violet-600" />
              {LOCATIONS.map(location => location.city).join(' · ')}
            </p>
          </Reveal>

          <Reveal direction="left" delay={100} className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-40px_rgba(37,99,235,0.75)] ring-1 ring-white/70">
              <img src="/images/company/digital-ecosystem.webp" alt="" className="sx-render aspect-[4/3] w-full object-cover" />
            </div>
            {/* Floating service chips: a quick visual index of what we do. */}
            <div className="sx-glass sx-float absolute -left-3 top-8 hidden items-center gap-3 rounded-2xl py-3 pl-3 pr-5 sm:flex lg:-left-10">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${SERVICES[1].theme.tile}`}>
                {(() => { const Icon = SERVICES[1].icon; return <Icon className="h-5 w-5" />; })()}
              </span>
              <span className="text-sm font-semibold text-slate-900">{SERVICES[1].short}</span>
            </div>
            <div className="sx-glass sx-float-late absolute -right-3 top-1/3 hidden items-center gap-3 rounded-2xl py-3 pl-3 pr-5 sm:flex lg:-right-6">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${SERVICES[4].theme.tile}`}>
                {(() => { const Icon = SERVICES[4].icon; return <Icon className="h-5 w-5" />; })()}
              </span>
              <span className="text-sm font-semibold text-slate-900">{SERVICES[4].short}</span>
            </div>
            <div className="sx-glass sx-float absolute -bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl px-5 py-4 sm:left-10 sm:right-auto">
              <div className="flex -space-x-2">
                {SERVICES.map(service => (
                  <span key={service.slug} className={`flex h-9 w-9 items-center justify-center rounded-full text-white ring-2 ring-white ${service.theme.tile}`}>
                    <service.icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="text-sm font-semibold leading-5 text-slate-900">Six practice areas,<br className="hidden sm:block" /> one point of contact</p>
            </div>
          </Reveal>
        </div>

        {/* Platforms */}
        <div className="border-t border-white/70 bg-white/60 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
            <p className="sx-label shrink-0 text-slate-500">Platforms and frameworks we work in</p>
            <ul className="flex flex-wrap gap-2">
              {PLATFORMS.map(platform => (
                <li key={platform} className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700">{platform}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="What we do"
            title={<>Six practice areas. <span className="sx-gradient-text">One point of contact.</span></>}
            lead="Most organisations juggle a helpdesk provider, a security consultant, a cloud reseller and a developer. We bring them under one roof, so nothing falls between suppliers."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 80} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Academy */}
      <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 p-7 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div className="sx-dots absolute inset-0 -z-10" aria-hidden="true" />
          <Reveal>
            <p className="sx-label inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-white">
              <GraduationCap className="h-4 w-4" /> New · Technology Academy
            </p>
            <h2 className="mt-6 text-4xl leading-[1.08] !text-white sm:text-5xl">Keep your people as current as your systems.</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
              Our subscription learning service for teams. Practical training taught by the people who do this work every day.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {ACADEMY_TOPICS.map(topic => (
                <li key={topic} className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white">{topic}</li>
              ))}
            </ul>
            <Link to="/academy" className="sx-btn sx-btn-white mt-9">About the Academy <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal direction="left" className="overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-white/40">
            <img src="/images/company/mission-compass.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="Products"
            labelClass="bg-white text-violet-700 shadow-sm"
            title="We build and operate our own software."
            lead="It keeps us honest. The standards we apply to client work are the ones our own platforms have to live up to in production."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => {
              const live = product.status === 'live';
              const body = (
                <>
                  <div className={`relative flex h-36 items-end justify-between overflow-hidden bg-gradient-to-br p-6 ${product.gradient}`}>
                    <div className="sx-dots absolute inset-0" aria-hidden="true" />
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white ring-1 ring-white/40 backdrop-blur">
                      <product.icon className="h-7 w-7" />
                    </span>
                    <span className="relative rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-800">
                      <span className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle ${live ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      {live ? 'Live' : 'In development'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-2xl">{product.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{product.tagline}</p>
                    <p className="mt-4 text-[0.9375rem] leading-7 text-slate-600">{product.description}</p>
                    <span className={`mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold ${product.accent}`}>
                      {live ? 'Open product' : 'Ask about the roadmap'}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </>
              );
              const className = 'sx-card group flex h-full flex-col overflow-hidden';
              return (
                <Reveal key={product.key} delay={index * 80} className="h-full">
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
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How we work" labelClass="bg-amber-50 text-amber-700" title="No surprises. Everything in writing." />
          <ProcessSteps steps={ENGAGEMENT_STEPS} />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
