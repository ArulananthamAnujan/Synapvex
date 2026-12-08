import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MaximusLogo from '../ui/MaximusLogo';
import { PRODUCTS } from '../../lib/products';
import { LOCATIONS } from '../../lib/locations';
import { SERVICES } from '../../lib/services';

const COMPANY_LINKS = [
  { label: 'About SynapVex', href: '/about' },
  { label: 'Technology Academy', href: '/academy' },
  { label: 'Contact', href: '/contact' },
  { label: 'Client portal', href: '/login' },
  { label: 'Verify a certificate', href: '/verify' },
];

const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Refunds', href: '/refund-policy' },
];

const linkClass = 'text-sm text-slate-600 transition-colors hover:text-blue-700';

export default function PublicFooter() {
  return (
    <footer className="relative overflow-hidden bg-white font-sans text-slate-600">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:py-20">
          <div>
            <Link to="/" className="inline-flex" aria-label="SynapVex home">
              <MaximusLogo height={52} variant="dark" brand="corporate" />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-6">
              Managed IT, cybersecurity, cloud, AI advisory and software, delivered by one accountable team.
            </p>
            <div className="mt-8 space-y-1.5">
              <a href="mailto:info@synapvex.com" className="block text-base font-semibold text-slate-950 transition-colors hover:text-blue-700">info@synapvex.com</a>
              <a href="tel:+8801321203140" className="block text-sm transition-colors hover:text-blue-700">+88 01321-203140</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            <div>
              <p className="sx-label text-violet-700">Services</p>
              <ul className="mt-4 space-y-2.5">
                {SERVICES.map(service => (
                  <li key={service.slug}><Link to={`/services/${service.slug}`} className={linkClass}>{service.short}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sx-label text-violet-700">Products</p>
              <ul className="mt-4 space-y-2.5">
                {PRODUCTS.map(product => (
                  <li key={product.key}>
                    {product.status === 'live' && product.href && product.external ? (
                      <a href={product.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} inline-flex items-center gap-1`}>
                        {product.name} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <Link to={product.status === 'live' && product.href ? product.href : `/products#${product.key}`} className={linkClass}>{product.name}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sx-label text-violet-700">Company</p>
              <ul className="mt-4 space-y-2.5">
                {COMPANY_LINKS.map(link => (
                  <li key={link.href}><Link to={link.href} className={linkClass}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-200 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SynapVex Technologies. {LOCATIONS.map(location => location.city).join(' · ')}</p>
          <nav className="flex gap-5" aria-label="Legal">
            {LEGAL_LINKS.map(link => (
              <Link key={link.href} to={link.href} className="transition-colors hover:text-blue-700">{link.label}</Link>
            ))}
          </nav>
        </div>
      </div>
      <p className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center font-grotesk text-[23vw] font-semibold leading-none tracking-[-0.06em] opacity-90" aria-hidden="true">
        SynapVex
      </p>
    </footer>
  );
}
