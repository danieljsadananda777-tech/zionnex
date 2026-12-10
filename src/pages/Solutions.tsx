import PageHeader from '../components/PageHeader';
import { CtaBand, SolutionsSection, WhySection } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Solutions() {
  usePageMeta('Solutions', 'Custom software, web applications, SaaS products, educational technology, business automation and digital integration by ZionNex IT Solutions.');
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Practical Software for Real Business Needs."
        description="We help institutions and businesses plan, build and improve the software they depend on."
      />
      <SolutionsSection withLink={false} />
      <WhySection />
      <CtaBand />
    </>
  );
}
