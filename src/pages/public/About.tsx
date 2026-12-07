import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CtaBand, Label, PageHero, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { LOCATIONS } from '../../lib/locations';

const PRINCIPLES = [
  { title: 'Outcomes over output', detail: 'Work is measured by what it delivers: efficiency gained, risk reduced, revenue grown. Not by hours logged or lines of code.' },
  { title: 'Partners, not vendors', detail: 'We work alongside clients with transparent communication, honest timelines and long-term support.' },
  { title: 'Security and reliability first', detail: 'Protection and maintainability are designed in from the start, not added once something has gone wrong.' },
  { title: 'Proven technology, used well', detail: 'We bring AI, automation and cloud within reach of every organisation, on platforms that will still be supported in five years.' },
];

const GOALS = [
  'Make enterprise-grade technology affordable for small and medium organisations',
  'Deliver every engagement with transparency and measurable results',
  'Keep security and reliability at the core of everything we ship',
  'Build software products that organisations genuinely run on every day',
  'Help educators and creators build under their own brand',
  'Grow a family of products and services that work better together',
];

export default function About() {
  return (
    <SiteShell>
      <PageHero
        label="Company"
        title="Enterprise-grade technology, without the enterprise overhead."
        lead="SynapVex Technologies is a technology services and software company. We run, secure and modernise systems for our clients, and we build products of our own."
      >
        <Link to="/services" className="sx-btn sx-btn-light">Our services <ArrowRight className="h-4 w-4" /></Link>
        <Link to="/contact" className="sx-btn sx-btn-ghost">Contact us</Link>
      </PageHero>

      <section id="mission" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <Label className="text-brass-600">Why we exist</Label>
          </Reveal>
          <Reveal>
            <p className="font-grotesk text-3xl leading-[1.3] tracking-tight text-ink-900 sm:text-[2.5rem]">
              Great technology should not be reserved for big enterprises. We started SynapVex to give growing
              organisations the same calibre of support, security and strategy.
            </p>
            <div className="mt-10 grid gap-8 text-lg leading-8 text-slate-600 sm:grid-cols-2">
              <p>
                We do it two ways. Hands-on services: managed IT, cybersecurity, networks, cloud, AI advisory and custom software.
                And a growing family of our own products, led by SynapVex Learn.
              </p>
              <p>
                Everything we deliver carries the same promise: honest communication, dependable engineering,
                and technology that keeps working long after the project ends.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-600">How we work</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Four principles behind every engagement.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 2) * 80} className="border-t-2 border-ink-900 pt-6">
                <h3 className="text-2xl">{principle.title}</h3>
                <p className="mt-3 max-w-lg text-base leading-7 text-slate-600">{principle.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate bg-ink-900 py-20 text-white sm:py-28">
        <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <Label className="text-brass-300">What we aim for</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">The standard we hold ourselves to.</h2>
          </Reveal>
          <ul className="border-t border-white/15">
            {GOALS.map((goal, index) => (
              <Reveal as="li" key={goal} delay={index * 40} className="flex gap-4 border-b border-white/15 py-5 text-lg leading-7 text-slate-200">
                <Check className="mt-1 h-5 w-5 shrink-0 text-brass-300" />
                {goal}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-600">Where we are</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Three offices, one team.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {LOCATIONS.map((location, index) => (
              <Reveal key={location.key} delay={index * 80} className="rounded-2xl border border-ink-900/10 bg-white p-7 sm:p-8">
                <p className="sx-label text-slate-500">{location.country}</p>
                <h3 className="mt-4 text-3xl">{location.city}</h3>
                <address className="mt-5 text-[0.9375rem] not-italic leading-7 text-slate-600">
                  {location.lines.map(line => <span key={line} className="block">{line}</span>)}
                </address>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
