import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Cloud, Headset, Network, ShieldCheck } from 'lucide-react';
import { CtaBand, Label, PageHero, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';

const LEARNING_AREAS = [
  { icon: Bot, title: 'AI at work', detail: 'Using AI tools productively and responsibly, and building the capability to adopt them across a team.' },
  { icon: ShieldCheck, title: 'Security awareness', detail: 'The habits that stop most incidents before they start, for every member of staff.' },
  { icon: Cloud, title: 'Cloud and modern workplace', detail: 'Getting real value from Microsoft 365, Google Workspace and the cloud platforms behind them.' },
  { icon: Network, title: 'Networking and infrastructure', detail: 'How networks, servers and identity fit together, for people who support or manage them.' },
  { icon: Headset, title: 'IT support practice', detail: 'Troubleshooting, documentation and service management for technical support roles.' },
];

const PRINCIPLES = [
  { title: 'Taught by practitioners', detail: 'The Academy is run by the same team that delivers our managed IT, security, cloud and AI work.' },
  { title: 'A subscription, not a one-off course', detail: 'Technology changes every quarter. Learning is ongoing, so your people stay current rather than catching up.' },
  { title: 'Built on our own platform', detail: 'Delivered through SynapVex Learn, with progress tracking and certificates built in.' },
];

export default function Academy() {
  return (
    <SiteShell>
      <PageHero
        label="New · Subscription service"
        title="SynapVex Technology Academy"
        lead="Technology and AI learning for teams, on subscription. Practical training that keeps your people as current as the systems they work with."
        image="/images/company/project-conversation.webp"
        imagePosition="70% 50%"
      >
        <Link to="/contact?topic=academy" className="sx-btn sx-btn-light">Register your interest <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Label className="text-brass-600">What your team learns</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">The skills behind every service we deliver.</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-600">
              The Academy covers the same ground as our practice areas, so what your people learn matches how modern organisations actually run their technology.
            </p>
          </Reveal>
          <ul className="border-t border-ink-900/15">
            {LEARNING_AREAS.map((area, index) => (
              <Reveal as="li" key={area.title} delay={index * 50} className="grid grid-cols-[auto_1fr] gap-5 border-b border-ink-900/15 py-7 sm:gap-7">
                <area.icon className="mt-1 h-6 w-6 text-ink-600" strokeWidth={1.5} />
                <div>
                  <h3 className="text-xl sm:text-2xl">{area.title}</h3>
                  <p className="mt-2 max-w-lg text-[0.9375rem] leading-7 text-slate-600">{area.detail}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate bg-ink-900 py-20 text-white sm:py-28">
        <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Label className="text-brass-300">How it is different</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Training from people who do the work.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 80} className="sx-glass rounded-2xl p-7 sm:p-8">
                <h3 className="text-2xl">{principle.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-7 text-slate-300">{principle.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right" className="overflow-hidden rounded-3xl">
            <img src="/images/company/mission-compass.webp" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </Reveal>
          <Reveal>
            <Label className="text-brass-600">Availability</Label>
            <h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Subscriptions are opening soon.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              We are finalising plans and the first programme now. Register your interest and we will contact you with the details before enrolments open.
            </p>
            <Link to="/contact?topic=academy" className="sx-btn sx-btn-dark mt-9">Register your interest <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Want training built around your organisation?"
        lead="Tell us about your team and what they need to be able to do. We will shape a programme to fit."
        action="Talk to the Academy team"
        href="/contact?topic=academy"
      />
    </SiteShell>
  );
}
