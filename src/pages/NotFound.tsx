import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.');
  return (
    <section className="bg-hero relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5 pt-[84px] text-center">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="relative">
        <p className="text-gradient text-8xl font-extrabold">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white">This page could not be found.</h1>
        <Link to="/" className="btn-primary mt-8"><ArrowLeft size={16} /> Back to Home</Link>
      </div>
    </section>
  );
}
