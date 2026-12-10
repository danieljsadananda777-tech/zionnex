import PageHeader from '../components/PageHeader';
import { CtaBand, TeamSection } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Team() {
  usePageMeta('Our Team', 'Meet the people behind ZionNex IT Solutions — Dr. SunderRaj, IT Director, and Daniel J Sadananda, Product Developer.');
  return (
    <>
      <PageHeader eyebrow="Our Team" title="Meet Our Leadership." description="The people guiding ZionNex IT Solutions and its digital product ecosystem." />
      <TeamSection />
      <CtaBand />
    </>
  );
}
