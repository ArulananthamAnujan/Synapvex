import { Bot, Check, Headset, Network, ShieldCheck } from 'lucide-react';

const TICKETS = [
  { title: 'New starter laptop setup', tag: 'Resolved', tone: 'bg-emerald-100 text-emerald-700' },
  { title: 'Shared mailbox access', tag: 'In progress', tone: 'bg-blue-100 text-blue-700' },
  { title: 'VPN drops at branch office', tag: 'Assigned', tone: 'bg-amber-100 text-amber-700' },
];

const CONTROLS = [
  ['Application control', 'w-[70%]'], ['Patch applications', 'w-[90%]'], ['Restrict admin rights', 'w-[60%]'],
  ['Multi-factor authentication', 'w-[95%]'], ['Regular backups', 'w-[80%]'],
];

/**
 * Illustrative interface collage for the home hero: the kind of work SynapVex
 * runs day to day, shown as product-style panels. Decorative only.
 */
export default function HeroConsole() {
  return (
    <div className="relative mx-auto h-[30rem] w-full max-w-[36rem] select-none sm:h-[34rem]" aria-hidden="true">
      {/* Service desk */}
      <div className="sx-panel sx-float absolute left-0 top-6 w-[78%] p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white"><Headset className="h-4 w-4" /></span>
            <span className="text-sm font-semibold text-slate-900">Service desk</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Within SLA</span>
        </div>
        <ul className="mt-4 space-y-2">
          {TICKETS.map(ticket => (
            <li key={ticket.title} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5">
              <span className="truncate text-[0.8125rem] font-medium text-slate-700">{ticket.title}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold ${ticket.tone}`}>{ticket.tag}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Essential Eight */}
      <div className="sx-panel sx-float-late absolute right-0 top-[10.5rem] w-[62%] p-5 sm:top-[11.5rem]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500 text-white"><ShieldCheck className="h-4 w-4" /></span>
          <span className="text-sm font-semibold text-slate-900">Essential Eight uplift</span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {CONTROLS.map(([name, width]) => (
            <li key={name}>
              <span className="text-[0.6875rem] font-medium text-slate-500">{name}</span>
              <span className="mt-1 block h-1.5 rounded-full bg-slate-100"><span className={`block h-full rounded-full bg-gradient-to-r from-rose-500 to-violet-500 ${width}`} /></span>
            </li>
          ))}
        </ul>
      </div>

      {/* Network */}
      <div className="sx-panel sx-float absolute bottom-10 left-[4%] w-[52%] p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500 text-white"><Network className="h-4 w-4" /></span>
          <span className="text-sm font-semibold text-slate-900">Network health</span>
        </div>
        <svg viewBox="0 0 200 56" className="mt-3 w-full" fill="none">
          <defs>
            <linearGradient id="sx-spark" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#14b8a6" stopOpacity="0.35" /><stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 40 C20 34 28 22 46 26 S76 44 96 30 S128 10 150 18 S182 30 200 12 V56 H0Z" fill="url(#sx-spark)" />
          <path d="M0 40 C20 34 28 22 46 26 S76 44 96 30 S128 10 150 18 S182 30 200 12" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <p className="mt-1 text-[0.6875rem] font-medium text-slate-500">Anomaly detection active</p>
      </div>

      {/* AI governance */}
      <div className="sx-panel sx-float-late absolute bottom-0 right-[3%] w-[44%] p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white"><Bot className="h-4 w-4" /></span>
          <span className="text-sm font-semibold text-slate-900">AI policy</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {['Risk register', 'Approved tools', 'Staff guidance'].map(item => (
            <li key={item} className="flex items-center gap-2 text-[0.75rem] font-medium text-slate-600">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-white"><Check className="h-2.5 w-2.5" strokeWidth={4} /></span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
