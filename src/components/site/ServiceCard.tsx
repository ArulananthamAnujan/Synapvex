import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { SynapVexService } from '../../lib/services';

/** Colour-coded card linking to a service page. Used on Home and Services. */
export default function ServiceCard({ service, itemCount = 3 }: { service: SynapVexService; itemCount?: number }) {
  const items = service.groups.flatMap(group => group.items);
  return (
    <Link to={`/services/${service.slug}`} className={`sx-card group relative flex h-full flex-col overflow-hidden p-7 sm:p-8 ${service.theme.border}`}>
      <span className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${service.theme.gradient}`} aria-hidden="true" />
      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg ${service.theme.tile}`}>
        <service.icon className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <h3 className="mt-6 text-2xl">{service.name}</h3>
      <p className="mt-3 text-[0.9375rem] leading-7 text-slate-600">{service.summary}</p>
      <ul className={`mt-6 space-y-2 rounded-2xl p-4 ${service.theme.soft}`}>
        {items.slice(0, itemCount).map(item => (
          <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-700">
            <span className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${service.theme.tile}`} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <span className={`mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold ${service.theme.text}`}>
        Explore service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
