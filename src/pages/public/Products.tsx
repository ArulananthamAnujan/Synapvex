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
        title={<>Software we build, run and <span className="sx-gradient-text">stand behind.</span></>}
        lead="SynapVex develops and operates its own platforms. Each one has a clear audience and an honest status: live, or still in development."
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {PRODUCTS.map(product => {
            const live = product.status === 'live';
            return (
              <Reveal
                key={product.key}
                id={product.key}
                className="sx-card grid scroll-mt-28 overflow-hidden !rounded-[2rem] lg:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="relative min-h-[18rem] overflow-hidden lg:min-h-[26rem]">
                  <img src={product.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: product.imagePosition }} />
                  <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-md">
                    <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {live ? 'Live' : 'In development'}
                  </span>
                </div>
                <div className="flex flex-col p-8 sm:p-10">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><product.icon className="h-6 w-6" /></span>
                    <div>
                      <h2 className="text-3xl sm:text-4xl">{product.name}</h2>
                      <p className="mt-1 text-sm font-semibold text-slate-500">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-6 text-lg leading-8 text-slate-600">{product.description}</p>
                  <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-slate-200 pt-8 sm:grid-cols-2">
                    {product.features.map(feature => (
                      <li key={feature} className="flex gap-3 text-[0.9375rem] leading-6 text-slate-700">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    {live && product.href && product.external ? (
                      <a href={product.href} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn-primary">Open {product.name} <ArrowUpRight className="h-4 w-4" /></a>
                    ) : live && product.href ? (
                      <Link to={product.href} className="sx-btn sx-btn-primary">Explore {product.name} <ArrowRight className="h-4 w-4" /></Link>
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
