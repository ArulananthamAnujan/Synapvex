import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { CtaBand, ProcessSteps, SectionHeading, SiteShell, PageHero } from '../../components/site/Site';
import ServiceCard from '../../components/site/ServiceCard';
import Reveal from '../../components/ui/Reveal';
import { ENGAGEMENT_STEPS, SERVICES } from '../../lib/services';

export default function Services() {
  return (
    <SiteShell>
      <PageHero
        label="Services"
        title={<>Everything your technology needs, <span className="sx-gradient-text">from one team.</span></>}
        lead="Six practice areas that cover the full life of your systems: running them day to day, keeping them secure, moving them to the cloud, and putting AI and custom software to work."
      >
        <Link to="/contact" className="sx-btn sx-btn-primary">Discuss your needs <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      {/* Quick jump */}
      <nav className="border-y border-slate-200 bg-white" aria-label="Services">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 sm:px-8">
          {SERVICES.map(service => (
            <li key={service.slug} className="shrink-0">
              <Link to={`/services/${service.slug}`} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80 ${service.theme.soft} ${service.theme.text}`}>
                <service.icon className="h-4 w-4" /> {service.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 80} className="h-full">
              <ServiceCard service={service} itemCount={5} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal className="relative isolate mx-auto flex max-w-7xl flex-col gap-8 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="sx-dots absolute inset-0 -z-10" aria-hidden="true" />
          <div className="max-w-2xl">
            <p className="sx-label inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2"><GraduationCap className="h-4 w-4" /> Also from SynapVex</p>
            <h2 className="mt-5 text-3xl !text-white sm:text-4xl">The Technology Academy</h2>
            <p className="mt-3 text-lg leading-8 text-white/85">
              A subscription learning service that builds your team's capability in AI, security and the tools they use every day.
            </p>
          </div>
          <Link to="/academy" className="sx-btn sx-btn-white shrink-0 self-start lg:self-auto">About the Academy <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How an engagement runs" labelClass="bg-white text-violet-700 shadow-sm" title="The same discipline, whichever service you start with." />
          <ProcessSteps steps={ENGAGEMENT_STEPS} ring="ring-[#f4f6ff]" />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
