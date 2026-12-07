import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PublicHeader from '../layout/PublicHeader';
import PublicFooter from '../layout/PublicFooter';
import Reveal from '../ui/Reveal';

/** Page wrapper for the corporate site: scoped typography, header and footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="sx min-h-screen overflow-x-clip">
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}

/** Small pill label that opens a section. */
export function Label({ children, className = 'bg-blue-50 text-blue-700' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`sx-label inline-flex items-center gap-2 rounded-full px-3.5 py-2 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Centred section heading used above grids. */
export function SectionHeading({ label, labelClass, title, lead }: { label: string; labelClass?: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <Label className={labelClass}>{label}</Label>
      <h2 className="mt-5 text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">{lead}</p>}
    </Reveal>
  );
}

interface PageHeroProps {
  label: string;
  title: ReactNode;
  lead: ReactNode;
  image?: string;
  /** Where the render sits inside its frame, e.g. "center" or "70% 50%". */
  imagePosition?: string;
  /** Tailwind gradient stops for the colour wash, e.g. "from-rose-100 via-pink-50 to-white". */
  wash?: string;
  /** Rendered over the bottom-left corner of the image. */
  badge?: ReactNode;
  children?: ReactNode;
}

/** Light, colourful hero used on every inner page: copy on the left, framed glass render on the right. */
export function PageHero({ label, title, lead, image = '/images/company/digital-ecosystem.webp', imagePosition = 'center', wash, badge, children }: PageHeroProps) {
  return (
    <section className={`relative isolate overflow-hidden pt-[72px] ${wash ? `bg-gradient-to-br ${wash}` : 'sx-mesh'}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          <Label className="bg-white text-blue-700 shadow-sm">{label}</Label>
          <h1 className="mt-6 text-[2.5rem] leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{lead}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        <Reveal direction="left" delay={100} className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(37,99,235,0.7)] ring-1 ring-white/70">
            <img src={image} alt="" className="sx-render aspect-[4/3] w-full object-cover" style={{ objectPosition: imagePosition }} />
          </div>
          {badge && <div className="sx-glass sx-float absolute -bottom-5 left-4 rounded-2xl px-5 py-4 sm:-left-6">{badge}</div>}
        </Reveal>
      </div>
    </section>
  );
}

/** Numbered engagement steps, joined by a gradient line on wide screens. */
export function ProcessSteps({ steps, ring = 'ring-white' }: { steps: { title: string; detail: string }[]; ring?: string }) {
  const tones = ['bg-blue-600', 'bg-violet-600', 'bg-pink-500', 'bg-amber-500'];
  return (
    <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="absolute left-0 right-0 top-7 hidden h-0.5 bg-gradient-to-r from-blue-500 via-violet-500 to-amber-400 lg:block" aria-hidden="true" />
      {steps.map((step, index) => (
        <Reveal as="li" key={step.title} delay={index * 90} className="relative">
          <span className={`relative flex h-14 w-14 items-center justify-center rounded-2xl font-grotesk text-xl font-semibold text-white shadow-lg ring-8 ${ring} ${tones[index % tones.length]}`}>
            {index + 1}
          </span>
          <h3 className="mt-6 text-2xl">{step.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-7 text-slate-600">{step.detail}</p>
        </Reveal>
      ))}
    </ol>
  );
}

interface CtaBandProps {
  title?: string;
  lead?: string;
  action?: string;
  href?: string;
}

/** Closing band shared by every page. */
export function CtaBand({
  title = 'Tell us what you need to fix, protect or build.',
  lead = 'A short conversation is enough for us to tell you whether we can help, and how we would go about it.',
  action = 'Start a conversation',
  href = '/contact',
}: CtaBandProps) {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="sx-vivid relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-7 py-16 text-center text-white sm:px-16 sm:py-20">
        <div className="sx-dots absolute inset-0 -z-10" aria-hidden="true" />
        <h2 className="mx-auto max-w-3xl text-4xl leading-[1.08] !text-white sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/85">{lead}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link to={href} className="sx-btn sx-btn-white">{action} <ArrowRight className="h-4 w-4" /></Link>
          <a href="mailto:info@synapvex.com" className="sx-btn sx-btn-onvivid">info@synapvex.com</a>
        </div>
      </Reveal>
    </section>
  );
}
