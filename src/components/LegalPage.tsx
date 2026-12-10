import type { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import PageHeader from './PageHeader';

export default function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="flex items-start gap-3 rounded-2xl bg-amber-400/10 p-5 text-sm text-amber-100 ring-1 ring-amber-400/30">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <p>
              <strong>Draft document.</strong> This content is a general draft provided for information and must be reviewed by a qualified legal professional before it is relied upon.
            </p>
          </div>
          <div className="prose-legal mt-4">{children}</div>
        </div>
      </section>
    </>
  );
}
