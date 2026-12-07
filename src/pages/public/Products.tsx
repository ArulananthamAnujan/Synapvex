import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CtaBand, PageHero, SiteShell } from '../../components/site/Site';
import Reveal from '../../components/ui/Reveal';
import { PRODUCTS } from '../../lib/products';

export default function Products() {
  return (
    <SiteShell>
      <PageHero
        label="Products"
        title="Software we build, run and stand behind."
        lead="SynapVex develops and operates its own platforms. Each one has a clear audience and an honest status: live, or still in development."
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {PRODUCTS.map(product => {
            const live = product.status === 'live';
            return (
              <Reveal
                key={product.key}
                id={product.key}
                className="grid scroll-mt-28 overflow-hidden rounded-3xl border border-ink-900/10 bg-white lg:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden bg-ink-900 p-8 text-white sm:p-10">
                  <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <product.icon className="h-9 w-9 text-brass-300" strokeWidth={1.25} />
                    <span className={`sx-label flex items-center gap-2 ${live ? 'text-emerald-300' : 'text-slate-400'}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                      {live ? 'Live' : 'In development'}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-4xl sm:text-5xl">{product.name}</h2>
                    <p className="mt-3 text-base text-slate-300">{product.tagline}</p>
                  </div>
                </div>
                <div className="flex flex-col p-8 sm:p-10">
                  <p className="text-lg leading-8 text-slate-700">{product.description}</p>
                  <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-ink-900/10 pt-8 sm:grid-cols-2">
                    {product.features.map(feature => (
                      <li key={feature} className="flex gap-3 text-[0.9375rem] leading-6 text-ink-800">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    {live && product.href && product.external ? (
                      <a href={product.href} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-dark">Open {product.name} <ArrowUpRight className="h-4 w-4" /></a>
                    ) : live && product.href ? (
                      <Link to={product.href} className="sx-btn sx-btn-dark">Explore {product.name} <ArrowRight className="h-4 w-4" /></Link>
                    ) : (
                      <Link to="/contact" className="sx-btn sx-btn-outline">Ask about the roadmap <ArrowRight className="h-4 w-4" /></Link>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Need something built around your operation?"
        lead="The team behind these products also designs and delivers custom software for clients."
        action="Discuss a build"
      />
    </SiteShell>
  );
}
