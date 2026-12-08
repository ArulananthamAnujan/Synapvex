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

/** Small coloured eyebrow that opens a section. Pass a text colour class. */
export function Label({ children, className = 'text-blue-600' }: { children: ReactNode; className?: string }) {
  // Older call sites pass pill classes (bg-*, shadow-*); only the text colour is kept.
  const tone = className.split(' ').filter(token => token.startsWith('text-')).join(' ') || 'text-blue-600';
  return <p className={`sx-eyebrow ${tone}`}>{children}</p>;
}

/** The moving colour field behind heroes. */
export function Aurora({ fade = true, full = false }: { fade?: boolean; full?: boolean }) {
  return (
    <div className={`sx-aurora ${full ? 'sx-aurora-full' : ''}`} aria-hidden="true">
      <div className="sx-aurora-band"><i /><i /><i /><i /></div>
      {fade && <div className="sx-aurora-fade" />}
    </div>
  );
}

/** Section heading: eyebrow, large title and an optional lead, left aligned on a wide measure. */
export function SectionHeading({ label, labelClass, title, lead }: { label: string; labelClass?: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <Reveal className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
      <div>
        <Label className={labelClass}>{label}</Label>
        <h2 className="sx-h2 mt-4">{title}</h2>
      </div>
      {lead && <p className="max-w-xl text-lg leading-8 text-slate-600 lg:pb-2">{lead}</p>}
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
    <section className={`relative isolate overflow-hidden pt-[72px] ${wash ? `bg-gradient-to-br ${wash}` : 'bg-white'}`}>
      {!wash && <div className="absolute inset-0 -z-10"><Aurora /></div>}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <Label className="text-blue-600">{label}</Label>
          <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.25rem]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9">{lead}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        <Reveal direction="left" delay={100} className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-[0_50px_90px_-40px_rgba(49,46,129,0.75)] ring-1 ring-white/70">
            <img src={image} alt="" className="sx-render aspect-[4/3] w-full object-cover" style={{ objectPosition: imagePosition }} />
          </div>
          {badge && <div className="sx-panel sx-float absolute -bottom-5 left-4 px-5 py-4 sm:-left-6">{badge}</div>}
        </Reveal>
      </div>
    </section>
  );
}

/** Numbered engagement steps, joined by a gradient line on wide screens. */
export function ProcessSteps({ steps, ring = 'ring-white', calm = false }: { steps: { title: string; detail: string }[]; ring?: string; calm?: boolean }) {
  const tones = calm ? ['bg-indigo-600'] : ['bg-blue-600', 'bg-violet-600', 'bg-pink-500', 'bg-amber-500'];
  return (
    <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className={`absolute left-0 right-0 top-7 hidden h-0.5 lg:block ${calm ? 'bg-slate-200' : 'bg-gradient-to-r from-blue-500 via-violet-500 to-amber-400'}`} aria-hidden="true" />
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
  /** Single-hue band without the moving colour. */
  calm?: boolean;
}

/** Closing band shared by every page. */
export function CtaBand({
  title = 'Tell us what you need to fix, protect or build.',
  lead = 'A short conversation is enough for us to tell you whether we can help, and how we would go about it.',
  action = 'Start a conversation',
  href = '/contact',
  calm = false,
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className={`absolute inset-0 -z-10 ${calm ? 'bg-gradient-to-br from-blue-600 to-indigo-700' : ''}`}>{!calm && <Aurora fade={false} full />}</div>
      <Reveal className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <h2 className="sx-display max-w-4xl !text-white drop-shadow-[0_2px_20px_rgba(49,46,129,0.35)]">{title}</h2>
        <p className="mt-7 max-w-xl text-xl leading-9 text-white/90">{lead}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to={href} className="sx-btn sx-btn-white">{action} <ArrowRight className="h-4 w-4" /></Link>
          <a href="mailto:info@synapvex.com" className="sx-btn sx-btn-onvivid">info@synapvex.com</a>
        </div>
      </Reveal>
    </section>
  );
}
