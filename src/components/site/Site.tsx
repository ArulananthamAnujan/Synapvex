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

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`sx-label flex items-center gap-3 ${className}`}>
      <span className="h-px w-8 bg-brass-400" aria-hidden="true" />
      {children}
    </p>
  );
}

interface PageHeroProps {
  label: string;
  title: ReactNode;
  lead: ReactNode;
  image?: string;
  /** Where the render sits inside its frame, e.g. "center" or "70% 50%". */
  imagePosition?: string;
  children?: ReactNode;
}

/** Dark hero used on every inner page. The glass render sits at full strength on the right. */
export function PageHero({ label, title, lead, image = '/images/company/digital-ecosystem.webp', imagePosition = 'center', children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pt-[72px] text-white">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] overflow-hidden md:block" aria-hidden="true">
        <img src={image} alt="" className="sx-render h-full w-full object-cover" style={{ objectPosition: imagePosition }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
      </div>
      <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <Reveal className="max-w-3xl">
          <Label className="text-brass-300">{label}</Label>
          <h1 className="mt-6 text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem]">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">{lead}</p>
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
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
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <img src="/images/company/project-conversation.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_60%] opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/10" aria-hidden="true" />
      <Reveal className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-2xl text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{lead}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to={href} className="sx-btn sx-btn-light">{action} <ArrowRight className="h-4 w-4" /></Link>
          <a href="mailto:info@synapvex.com" className="text-sm font-medium text-slate-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white">info@synapvex.com</a>
        </div>
      </Reveal>
    </section>
  );
}
