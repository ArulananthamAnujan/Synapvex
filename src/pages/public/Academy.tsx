import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Cloud, GraduationCap, Headset, Network, Repeat, ShieldCheck, Users } from 'lucide-react';
import { CtaBand, Label, PageHero, SectionHeading, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';

const LEARNING_AREAS = [
  { icon: Bot, tile: 'bg-violet-600', soft: 'bg-violet-50', title: 'AI at work', detail: 'Using AI tools productively and responsibly, and building the capability to adopt them across a team.' },
  { icon: ShieldCheck, tile: 'bg-rose-500', soft: 'bg-rose-50', title: 'Security awareness', detail: 'The habits that stop most incidents before they start, for every member of staff.' },
  { icon: Cloud, tile: 'bg-cyan-500', soft: 'bg-cyan-50', title: 'Cloud and modern workplace', detail: 'Getting real value from Microsoft 365, Google Workspace and the cloud platforms behind them.' },
  { icon: Network, tile: 'bg-teal-500', soft: 'bg-teal-50', title: 'Networking and infrastructure', detail: 'How networks, servers and identity fit together, for people who support or manage them.' },
  { icon: Headset, tile: 'bg-blue-600', soft: 'bg-blue-50', title: 'IT support practice', detail: 'Troubleshooting, documentation and service management for technical support roles.' },
];

const PRINCIPLES = [
  { icon: Users, title: 'Taught by practitioners', detail: 'The Academy is run by the same team that delivers our managed IT, security, cloud and AI work.' },
  { icon: Repeat, title: 'A subscription, not a one-off course', detail: 'Technology changes every quarter. Learning is ongoing, so your people stay current rather than catching up.' },
  { icon: GraduationCap, title: 'Built on our own platform', detail: 'Delivered through SynapVex Learn, with progress tracking and certificates built in.' },
];

export default function Academy() {
  return (
    <SiteShell>
      <PageHero
        label="New · Subscription service"
        title={<>SynapVex <span className="sx-gradient-text">Technology Academy</span></>}
        lead="Technology and AI learning for teams, on subscription. Practical training that keeps your people as current as the systems they work with."
        image="/images/company/mission-compass.webp"
        wash="from-violet-100 via-fuchsia-50 to-amber-50"
        badge={
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white"><GraduationCap className="h-5 w-5" /></span>
            <p className="text-sm font-semibold leading-5 text-slate-900">Opening soon<br /><span className="font-normal text-slate-500">Register your interest</span></p>
          </div>
        }
      >
        <Link to="/contact?topic=academy" className="sx-btn sx-btn-primary">Register your interest <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="What your team learns"
            labelClass="bg-violet-50 text-violet-700"
            title="The skills behind every service we deliver."
            lead="The Academy covers the same ground as our practice areas, so what your people learn matches how modern organisations actually run their technology."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {LEARNING_AREAS.map((area, index) => (
              <Reveal key={area.title} delay={(index % 3) * 80} className={`rounded-3xl p-7 lg:col-span-2 ${area.soft} ${index === 3 ? 'lg:col-start-2' : ''}`}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ${area.tile}`}><area.icon className="h-7 w-7" /></span>
                <h3 className="mt-6 text-2xl">{area.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-7 text-slate-600">{area.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f6ff] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="How it is different" labelClass="bg-white text-blue-700 shadow-sm" title="Training from people who do the work." />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 80} className="sx-card p-7 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white"><principle.icon className="h-6 w-6" /></span>
                <h3 className="mt-6 text-2xl">{principle.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-7 text-slate-600">{principle.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="right" className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(37,99,235,0.7)]">
            <img src="/images/company/project-conversation.webp" alt="" className="aspect-[4/3] w-full object-cover object-[70%_50%]" loading="lazy" />
          </Reveal>
          <Reveal>
            <Label className="bg-amber-50 text-amber-700">Availability</Label>
            <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">Subscriptions are opening soon.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We are finalising plans and the first programme now. Register your interest and we will contact you with the details before enrolments open.
            </p>
            <Link to="/contact?topic=academy" className="sx-btn sx-btn-primary mt-8">Register your interest <ArrowRight className="h-4 w-4" /></Link>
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
