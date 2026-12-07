import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PublicHeader from '../../components/layout/PublicHeader';
import PublicFooter from '../../components/layout/PublicFooter';
import { Label } from '../../components/site/Site';

export default function NotFound() {
  return (
    <div className="sx flex min-h-screen flex-col !bg-ink-950 text-white">
      <PublicHeader />
      <main className="relative isolate flex flex-1 items-center px-5 pb-24 pt-[calc(72px+6rem)] sm:px-8">
        <div className="sx-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto w-full max-w-7xl">
          <Label className="text-brass-300">Error 404</Label>
          <h1 className="mt-6 text-5xl sm:text-7xl">Page not found.</h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/" className="sx-btn sx-btn-light"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
            <Link to="/contact" className="sx-btn sx-btn-ghost">Contact us</Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
