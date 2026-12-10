import { Building2, GraduationCap, UserCog, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { CampusShowcase, CtaBand } from '../components/Sections';
import type { IconItem } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

const audiences: IconItem[] = [
  { icon: Building2, title: 'Institutions', description: 'Bring courses, people and learning activity together on one platform.' },
  { icon: UserCog, title: 'Administrators', description: 'Oversee courses, users and operations from a central dashboard.' },
  { icon: GraduationCap, title: 'Teachers', description: 'Share learning materials and evaluate learners with less effort.' },
  { icon: Users, title: 'Students', description: 'Access courses, materials and assessments, and follow their own progress.' },
];

export default function ZionCampus() {
  usePageMeta('Zion Campus — Learning Management System', 'Zion Campus is a modern Learning Management System that helps educational institutions manage digital learning through a unified platform.');
  return (
    <>
      <PageHeader
        eyebrow="Zion Campus"
        title="Zion Campus — A Unified Platform for Modern Learning."
        description="Learning Management System | Educational Technology"
      />
      <CampusShowcase showDetailsLink={false} />
      <section className="bg-navy-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Built for everyone" title="Designed for Every Role in an Institution." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <ProductCard key={a.title} item={a} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
