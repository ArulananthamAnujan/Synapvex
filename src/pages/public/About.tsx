import { Link } from 'react-router-dom';
import { ArrowRight, Check, Handshake, MapPin, ShieldCheck, Target, Wrench } from 'lucide-react';
import { CtaBand, Label, PageHero, SectionHeading, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { LOCATIONS } from '../../lib/locations';

const PRINCIPLES = [
  { icon: Target, tile: 'bg-blue-600', soft: 'bg-blue-50', title: 'Outcomes over output', detail: 'Work is measured by what it delivers: efficiency gained, risk reduced, revenue grown. Not by hours logged or lines of code.' },
  { icon: Handshake, tile: 'bg-violet-600', soft: 'bg-violet-50', title: 'Partners, not vendors', detail: 'We work alongside clients with transparent communication, honest timelines and long-term support.' },
  { icon: ShieldCheck, tile: 'bg-rose-500', soft: 'bg-rose-50', title: 'Security and reliability first', detail: 'Protection and maintainability are designed in from the start, not added once something has gone wrong.' },
  { icon: Wrench, tile: 'bg-amber-500', soft: 'bg-amber-50', title: 'Proven technology, used well', detail: 'We bring AI, automation and cloud within reach of every organisation, on platforms that will still be supported in five years.' },
];

const GOALS = [
  'Make enterprise-grade technology affordable for small and medium organisations',
  'Deliver every engagement with transparency and measurable results',
  'Keep security and reliability at the core of everything we ship',
  'Build software products that organisations genuinely run on every day',
  'Help educators and creators build under their own brand',
  'Grow a family of products and services that work better together',
];

const OFFICE_TONES = ['from-blue-600 to-indigo-600', 'from-teal-500 to-emerald-600', 'from-violet-600 to-fuchsia-600'];

export default function About() {
  return (
    <SiteShell>
      <PageHero
        label="Company"
        title={<>Enterprise-grade technology, <span className="sx-gradient-text">without the enterprise overhead.</span></>}
        lead="SynapVex Technologies is a technology services and software company. We run, secure and modernise systems for our clients, and we build products of our own."
        image="/images/company/mission-compass.webp"
      >
        <Link to="/services" className="sx-btn sx-btn-primary">Our services <ArrowRight className="h-4 w-4" /></Link>
        <Link to="/contact" className="sx-btn sx-btn-outline">Contact us</Link>
      </PageHero>

      <section id="mission" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal>
            <Label>Why we exist</Label>
            <p className="mt-7 font-grotesk text-3xl font-medium leading-[1.3] tracking-tight text-[#0d1640] sm:text-[2.6rem]">
              Great technology should not be reserved for big enterprises. We started SynapVex to give growing
              organisations <span className="sx-gradient-text">the same calibre of support, security and strategy.</span>
            </p>
          </Reveal>
          <Reveal className="mt-12 grid gap-6 text-left sm:grid-cols-2">
            <p className="rounded-3xl bg-blue-50 p-7 text-lg leading-8 text-slate-700">
              We do it two ways. Hands-on services: managed IT, cybersecurity, networks, cloud, AI advisory and custom software.
              And a growing family of our own products, led by SynapVex Learn.
            </p>
            <p className="rounded-3xl bg-violet-50 p-7 text-lg leading-8 text-slate-700">
              Everything we deliver carries the same promise: honest communication, dependable engineering,
              and technology that keeps working long after the project ends.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How we work" labelClass="bg-white text-violet-700 shadow-sm" title="Four principles behind every engagement." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 2) * 80} className="sx-card flex gap-5 p-7 sm:p-8">
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${principle.tile}`}><principle.icon className="h-7 w-7" /></span>
                <div>
                  <h3 className="text-2xl">{principle.title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">{principle.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Label className="bg-emerald-50 text-emerald-700">What we aim for</Label>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">The standard we hold ourselves to.</h2>
          </Reveal>
          <ul className="grid gap-3">
            {GOALS.map((goal, index) => (
              <Reveal as="li" key={goal} delay={index * 40} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-lg leading-7 text-slate-800">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>
                {goal}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="Where we are" labelClass="bg-white text-blue-700 shadow-sm" title="Three offices, one team." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {LOCATIONS.map((location, index) => (
              <Reveal key={location.key} delay={index * 80} className="sx-card overflow-hidden">
                <div className={`relative flex h-28 items-end bg-gradient-to-br p-6 text-white ${OFFICE_TONES[index % OFFICE_TONES.length]}`}>
                  <div className="sx-dots absolute inset-0" aria-hidden="true" />
                  <MapPin className="relative h-8 w-8" />
                </div>
                <div className="p-7">
                  <p className="sx-label text-slate-500">{location.country}</p>
                  <h3 className="mt-2 text-3xl">{location.city}</h3>
                  <address className="mt-4 text-[0.9375rem] not-italic leading-7 text-slate-600">
                    {location.lines.map(line => <span key={line} className="block">{line}</span>)}
                  </address>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
