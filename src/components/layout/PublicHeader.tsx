import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import MaximusLogo from '../ui/MaximusLogo';
import { SERVICES } from '../../lib/services';

const NAV_LINKS = [
  { label: 'Academy', href: '/academy' },
  { label: 'Products', href: '/products' },
  { label: 'Company', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, profile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setServicesOpen(false); };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const signedIn = Boolean(user && profile);
  const openPortal = () => {
    if (!signedIn) navigate('/login');
    else if (profile?.role === 'admin') navigate('/admin');
    else if (profile?.role === 'teacher') navigate('/teacher');
    else navigate('/student');
  };

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b font-sans transition-colors duration-300 ${
        scrolled || mobileOpen || servicesOpen
          ? 'border-slate-200/80 bg-white/95 shadow-[0_10px_30px_-20px_rgba(30,58,138,0.45)] backdrop-blur-xl'
          : 'border-transparent bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center" aria-label="SynapVex home">
          <MaximusLogo height={44} variant="dark" brand="corporate" />
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Primary">
          <div ref={servicesRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen(open => !open)}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              className={linkClass(isActive('/services'))}
            >
              Services
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div
                id="services-menu"
                className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3 animate-fade-in"
              >
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_40px_80px_-30px_rgba(30,58,138,0.45)]">
                  <div className="grid grid-cols-2 gap-1">
                    {SERVICES.map(service => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="group flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-slate-50"
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${service.theme.tile}`}><service.icon className="h-5 w-5" strokeWidth={1.75} /></span>
                        <span>
                          <span className="block text-sm font-semibold text-slate-950">{service.name}</span>
                          <span className="mt-1 block text-xs leading-5 text-slate-500">{service.summary}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="mt-1 flex items-center justify-between rounded-2xl bg-blue-50 px-5 py-3.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100"
                  >
                    All services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
          {NAV_LINKS.map(link => (
            <Link key={link.href} to={link.href} className={linkClass(isActive(link.href))}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button type="button" onClick={openPortal} className="rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100">
            {signedIn ? 'Workspace' : 'Client portal'}
          </button>
          <Link to="/contact" className="sx-btn sx-btn-primary !py-2.5">
            Talk to us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(open => !open)}
          className="-mr-2 p-2 text-slate-900 lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-10 pt-6 lg:hidden">
          <p className="sx-label text-slate-500">Services</p>
          <ul className="mt-3 space-y-1">
            {SERVICES.map(service => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`} className="flex items-center gap-3 rounded-2xl py-2 text-base font-semibold text-slate-900">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${service.theme.tile}`}><service.icon className="h-4 w-4" /></span>
                  <span className="flex-1">{service.name}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-1">
            {[{ label: 'All services', href: '/services' }, ...NAV_LINKS].map(link => (
              <li key={link.href}>
                <Link to={link.href} className="block py-2.5 text-xl font-semibold tracking-tight text-slate-900">{link.label}</Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link to="/contact" className="sx-btn sx-btn-primary">Talk to us <ArrowUpRight className="h-4 w-4" /></Link>
            <button type="button" onClick={openPortal} className="sx-btn sx-btn-outline">{signedIn ? 'Open workspace' : 'Client portal'}</button>
          </div>
        </div>
      )}
    </header>
  );
}
