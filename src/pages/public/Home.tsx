import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileCheck2, GraduationCap, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Aurora, CtaBand, ProcessSteps, SectionHeading, SiteShell } from '../../components/site/Site';
import ServiceExplorer from '../../components/site/ServiceExplorer';
import Reveal from '../../components/ui/Reveal';
import { PRODUCTS } from '../../lib/products';
import { LOCATIONS } from '../../lib/locations';
import { ENGAGEMENT_STEPS, SERVICES } from '../../lib/services';

const PLATFORMS = [
  'Microsoft 365', 'Google Workspace', 'Microsoft Azure', 'AWS',
  'Entra ID', 'Intune', 'SharePoint', 'Teams', 'Essential Eight',
];

const STATEMENT = [
  { text: 'Run it.', tone: 'text-blue-600' },
  { text: 'Secure it.', tone: 'text-rose-500' },
  { text: 'Connect it.', tone: 'text-teal-500' },
  { text: 'Move it to the cloud.', tone: 'text-cyan-500' },
  { text: 'Make it smarter.', tone: 'text-violet-600' },
  { text: 'Build what is missing.', tone: 'text-amber-500' },
];

const ACADEMY_TOPICS = ['AI at work', 'Security awareness', 'Cloud and modern workplace', 'IT support practice'];

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-white pt-[72px]">
        <div className="absolute inset-0 -z-10"><Aurora /></div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-24 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:pb-36 lg:pt-24">
          <Reveal>
            <Link to="/academy" className="group inline-flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 backdrop-blur transition-colors hover:bg-white">
              <span className="rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-2.5 py-1 text-xs text-white">New</span>
              SynapVex Technology Academy
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <h1 className="sx-display mt-8">
              Technology run by one <span className="sx-gradient-text">accountable team.</span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-9 text-slate-700">
              We manage, secure and modernise the systems organisations depend on:
              IT support, cybersecurity, cloud, networks, AI and software.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="sx-btn sx-btn-primary">Talk to our team <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/services" className="sx-btn sx-btn-outline">Explore services</Link>
            </div>
            <p className="mt-10 flex items-center gap-2 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 text-violet-600" />
              {LOCATIONS.map(location => location.city).join(' · ')}
            </p>
          </Reveal>
          <Reveal direction="left" delay={120} className="relative mx-auto w-full max-w-xl pb-24 sm:pb-20 lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_50px_100px_-40px_rgba(49,46,129,0.8)] ring-1 ring-white/60">
              <img src="/images/company/digital-ecosystem.webp" alt="" className="sx-render aspect-[5/4] w-full object-cover" />
            </div>
            <nav aria-label="Practice areas" className="sx-panel absolute inset-x-4 bottom-0 p-2 sm:inset-x-8">
              <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                {SERVICES.map(service => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-slate-100">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${service.theme.tile}`}>
                        <service.icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
                      </span>
                      <span className="text-sm font-semibold text-slate-900">{service.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* Platforms */}
      <section className="border-y border-slate-100 bg-white py-8" aria-label="Platforms and frameworks we work in">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-sm font-semibold text-slate-500">Platforms and frameworks<br className="hidden lg:block" /> we work in</p>
          <div className="sx-marquee min-w-0 flex-1">
            <ul className="sx-marquee-track">
              {[...PLATFORMS, ...PLATFORMS].map((platform, index) => (
                <li key={`${platform}-${index}`} aria-hidden={index >= PLATFORMS.length} className="px-7 font-grotesk text-2xl font-semibold tracking-tight text-slate-400">
                  {platform}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="bg-white py-24 sm:py-36">
        <Reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="sx-display max-w-6xl font-grotesk text-[#0d1640]">
            {STATEMENT.map(phrase => (
              <span key={phrase.text} className={`${phrase.tone} mr-[0.25em] inline-block`}>{phrase.text}</span>
            ))}
          </p>
          <p className="mt-10 max-w-2xl text-xl leading-9 text-slate-600">
            Most organisations juggle a helpdesk provider, a security consultant, a cloud reseller and a developer.
            We bring them under one roof, so nothing falls between suppliers.
          </p>
        </Reveal>
      </section>

      {/* Services explorer */}
      <section className="bg-[#f5f6fb] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="Services"
            title="Six practice areas. One point of contact."
            lead="Choose a practice to see what it covers. Each one can stand alone, and they work best together."
          />
          <Reveal className="mt-14">
            <ServiceExplorer />
          </Reveal>
        </div>
      </section>

      {/* Why: bento */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="Why SynapVex" labelClass="text-violet-600" title="Built the way you would build it yourself." />
          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            <Reveal className="sx-tile flex min-h-[22rem] flex-col justify-between bg-[#f5f6fb] p-8 sm:p-10 lg:col-span-4">
              <div className="flex -space-x-3">
                {SERVICES.map(service => (
                  <span key={service.slug} className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ring-4 ring-[#f5f6fb] ${service.theme.tile}`}>
                    <service.icon className="h-6 w-6" />
                  </span>
                ))}
              </div>
              <div>
                <h3 className="max-w-lg text-3xl leading-[1.1] sm:text-4xl">One team across IT, security, cloud, network, AI and software.</h3>
                <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">When something breaks there is one number to call, and one team that already knows your environment.</p>
              </div>
            </Reveal>
            <Reveal delay={80} className="sx-tile flex min-h-[22rem] flex-col justify-between bg-gradient-to-br from-blue-600 to-violet-600 p-8 text-white lg:col-span-2">
              <FileCheck2 className="h-10 w-10" strokeWidth={1.5} />
              <div>
                <h3 className="text-3xl leading-[1.1] !text-white">Everything in writing.</h3>
                <p className="mt-4 text-lg leading-8 text-white/85">Scope, priorities and service levels are agreed before work starts.</p>
              </div>
            </Reveal>
            <Reveal className="sx-tile flex min-h-[20rem] flex-col justify-between bg-rose-50 p-8 lg:col-span-2">
              <ShieldCheck className="h-10 w-10 text-rose-500" strokeWidth={1.5} />
              <div>
                <h3 className="text-3xl leading-[1.1]">Security first.</h3>
                <p className="mt-4 text-lg leading-8 text-slate-600">Assessed against the Essential Eight and designed in from day one.</p>
              </div>
            </Reveal>
            <Reveal delay={80} className="sx-tile flex min-h-[20rem] flex-col justify-between bg-amber-50 p-8 lg:col-span-2">
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.map(product => (
                  <span key={product.key} className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-3.5 py-2 text-sm font-semibold text-white ${product.gradient}`}>
                    <product.icon className="h-4 w-4" /> {product.name.replace('SynapVex ', '')}
                  </span>
                ))}
              </div>
              <div>
                <h3 className="text-3xl leading-[1.1]">We ship our own software.</h3>
                <p className="mt-4 text-lg leading-8 text-slate-600">Our standards have to hold up in our own products, in production.</p>
              </div>
            </Reveal>
            <Reveal delay={160} className="sx-tile flex min-h-[20rem] flex-col justify-between bg-teal-50 p-8 lg:col-span-2">
              <Users className="h-10 w-10 text-teal-600" strokeWidth={1.5} />
              <div>
                <h3 className="text-3xl leading-[1.1]">Three offices, one team.</h3>
                <p className="mt-4 text-lg leading-8 text-slate-600">{LOCATIONS.map(location => location.city).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Academy */}
      <section className="bg-white px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 p-8 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div className="sx-dots absolute inset-0 -z-10" aria-hidden="true" />
          <Reveal>
            <p className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-white/90"><GraduationCap className="h-5 w-5" /> New · Technology Academy</p>
            <h2 className="sx-h2 mt-5 !text-white">Keep your people as current as your systems.</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
              Our subscription learning service for teams. Practical training taught by the people who do this work every day.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {ACADEMY_TOPICS.map(topic => (
                <li key={topic} className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-medium text-white ring-1 ring-white/25">{topic}</li>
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
      <section className="bg-[#f5f6fb] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="Products"
            labelClass="text-violet-600"
            title="We build and operate our own software."
            lead="It keeps us honest. The standards we apply to client work are the ones our own platforms have to live up to in production."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => {
              const live = product.status === 'live';
              const body = (
                <>
                  <div className={`relative flex h-44 items-end justify-between overflow-hidden bg-gradient-to-br p-6 ${product.gradient}`}>
                    <div className="sx-dots absolute inset-0" aria-hidden="true" />
                    <product.icon className="absolute -right-6 -top-6 h-40 w-40 text-white/15" strokeWidth={1} aria-hidden="true" />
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
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How we work" labelClass="text-amber-600" title="No surprises. Everything in writing." />
          <ProcessSteps steps={ENGAGEMENT_STEPS} />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
