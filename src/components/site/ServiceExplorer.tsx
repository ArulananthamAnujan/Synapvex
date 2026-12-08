import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../../lib/services';

/** Interactive services browser: pick a practice on the left, read it on the right. */
export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];
  const items = service.groups.flatMap(group => group.items);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.42fr_1fr] lg:gap-10">
      <div role="tablist" aria-label="Services" aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {SERVICES.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              id={`service-tab-${item.slug}`}
              aria-selected={selected}
              aria-controls="service-panel"
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              className={`group flex shrink-0 items-center gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 lg:w-full ${
                selected ? 'bg-white shadow-[0_18px_40px_-22px_rgba(49,46,129,0.55)] ring-1 ring-slate-200' : 'hover:bg-white/70'
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${selected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200'}`}>
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className={`whitespace-nowrap font-grotesk text-[1.0625rem] font-semibold tracking-tight lg:whitespace-normal ${selected ? 'text-[#0d1640]' : 'text-slate-500'}`}>
                {item.short}
              </span>
              <ArrowRight className={`ml-auto hidden h-4 w-4 transition-all lg:block ${selected ? 'translate-x-0 text-indigo-600 opacity-100' : '-translate-x-2 opacity-0'}`} />
            </button>
          );
        })}
      </div>

      <div
        key={service.slug}
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${service.slug}`}
        className="relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-[0_24px_60px_-40px_rgba(49,46,129,0.45)] ring-1 ring-slate-200 animate-fade-in sm:p-10 lg:p-12"
      >
        <div className="relative">
          <p className="sx-eyebrow text-indigo-600">{service.short}</p>
          <h3 className="mt-3 max-w-xl text-3xl leading-[1.08] sm:text-[2.6rem]">{service.name}</h3>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">{service.summary}</p>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {items.slice(0, 6).map(item => (
              <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-6 text-slate-800">
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white`}><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                {item}
              </li>
            ))}
          </ul>
          <Link to={`/services/${service.slug}`} className="sx-btn sx-btn-primary mt-9">
            Explore {service.short} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
