import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SERVICES } from '../../lib/services';

const DEFAULT_DESCRIPTION = 'SynapVex runs, secures and modernises technology for organisations: managed IT, cybersecurity, cloud, networking, AI advisory and software.';
const PUBLIC_META: Record<string, { title: string; description: string }> = {
  '/': { title: 'SynapVex Technologies | Managed IT, Cybersecurity, Cloud & AI', description: DEFAULT_DESCRIPTION },
  '/services': { title: 'Services | SynapVex Technologies', description: 'Managed IT, cybersecurity, networking, cloud, AI advisory and software from one accountable team.' },
  ...Object.fromEntries(SERVICES.map(service => [
    `/services/${service.slug}`,
    { title: `${service.name} | SynapVex Technologies`, description: service.summary },
  ])),
  '/academy': { title: 'SynapVex Technology Academy | Technology & AI Learning', description: 'Subscription technology and AI learning for teams, taught by practitioners.' },
  '/products': { title: 'Products | SynapVex Technologies', description: 'Software SynapVex builds and operates: SynapVex Learn, SynapVex PTE and SynapVex CRM.' },
  '/products/learn': { title: 'SynapVex Learn | AI-Powered Learning Platform', description: 'Create, deliver and manage engaging online learning with AI-assisted course tools.' },
  '/courses': { title: 'Online Courses | SynapVex Learn', description: 'Browse online courses from independent educators and organisations using SynapVex Learn.' },
  '/teach': { title: 'Teach Online | SynapVex Learn', description: 'Build courses, assessments and learning materials with an AI-assisted teaching workspace.' },
  '/teach/register': { title: 'Create Your Educator Account | SynapVex Learn', description: 'Start creating and delivering online courses with SynapVex Learn.' },
  '/about': { title: 'About SynapVex Technologies', description: 'Who SynapVex is, why we exist and the principles behind every engagement.' },
  '/contact': { title: 'Contact SynapVex Technologies', description: 'Contact SynapVex about managed IT, security, cloud, AI, software or the Technology Academy.' },
  '/verify': { title: 'Verify a Certificate | SynapVex Learn', description: 'Verify the authenticity of a SynapVex Learn course certificate.' },
  '/privacy': { title: 'Privacy Policy | SynapVex', description: 'Read the SynapVex privacy policy.' },
  '/terms': { title: 'Terms of Service | SynapVex', description: 'Read the SynapVex terms of service.' },
  '/refund-policy': { title: 'Refund Policy | SynapVex', description: 'Read the SynapVex refund policy.' },
};

function setMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    const [key, raw] = attribute.split('=');
    element.setAttribute(key, raw.replace(/"/g, ''));
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const basePath = pathname.startsWith('/courses/') ? '/courses' : pathname.startsWith('/verify/') ? '/verify' : pathname;
    const meta = PUBLIC_META[basePath] ?? { title: 'SynapVex Learn', description: DEFAULT_DESCRIPTION };
    const isPrivate = /^\/(admin|co-admin|org|teacher|student|dashboard|login|register|forgot-password)(\/|$)/.test(pathname);
    const canonicalUrl = `https://synapvex.com.au${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'name=description', meta.description);
    setMeta('meta[name="robots"]', 'name=robots', isPrivate ? 'noindex, nofollow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'property=og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property=og:description', meta.description);
    setMeta('meta[property="og:url"]', 'property=og:url', canonicalUrl);
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}
