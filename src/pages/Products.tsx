import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CampusLogo, CtaBand } from '../components/Sections';
import { campusFeatures } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Products() {
  usePageMeta('Products', 'Explore the products built by ZionNex IT Solutions, including Zion Campus — a modern Learning Management System for educational institutions.');
  const { product } = siteConfig;
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Software Products Built for Real-World Use."
        description="We focus on building dependable products that institutions and businesses can rely on every day."
      />

      <section className="bg-navy-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <article className="gradient-border relative overflow-hidden rounded-[32px] shadow-[0_30px_80px_-40px_rgba(7,20,38,0.5)]">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="bg-hero relative isolate flex items-center justify-center overflow-hidden p-10 sm:p-14">
                  <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
                  <div className="orb animate-drift -z-10 h-64 w-64 bg-cyan/25" aria-hidden />
                  <CampusLogo className="h-48 w-48 sm:h-64 sm:w-64" />
                </div>
                <div className="p-8 sm:p-12">
                  <span className="inline-flex rounded-full bg-cyan/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan">Flagship Product</span>
                  <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{product.name}</h2>
                  <p className="mt-2 text-sm font-semibold text-mist/60">{product.category}</p>
                  <p className="mt-5 leading-relaxed text-mist/75">
                    Zion Campus is a modern Learning Management System designed to help educational institutions manage digital learning experiences through a unified platform.
                  </p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {campusFeatures.map((f) => (
                      <li key={f.title} className="flex items-center gap-2.5 text-sm font-medium text-white">
                        <f.icon size={16} className="shrink-0 text-cyan" /> {f.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      Visit Zion Campus <ExternalLink size={16} />
                    </a>
                    <Link to="/products/zion-campus" className="btn-outline">
                      View details <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
