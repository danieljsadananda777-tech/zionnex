import type { ReactNode } from 'react';
import PageHeader from './PageHeader';

export default function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="prose-legal">{children}</div>
        </div>
      </section>
    </>
  );
}