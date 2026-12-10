import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Dark navy banner used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-hero relative isolate overflow-hidden pt-[84px]">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div className="orb animate-drift -z-10 right-10 top-10 h-72 w-72 bg-brand/30" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 text-center sm:px-8 sm:pb-20 sm:pt-20">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs font-semibold text-mist/60">
          <Link to="/" className="hover:text-cyan">Home</Link>
          <ChevronRight size={13} />
          <span className="text-cyan">{eyebrow}</span>
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white text-balance sm:text-5xl"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mist/80 sm:text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
    </section>
  );
}
