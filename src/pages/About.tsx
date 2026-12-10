import PageHeader from '../components/PageHeader';
import { AboutSection, CtaBand, WhySection } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('About Us', 'ZionNex IT Solutions is an emerging technology venture focused on developing meaningful software products and digital solutions.');
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A Technology Venture Built on Purpose."
        description="We develop practical software products, scalable digital platforms and technology solutions that solve real problems."
      />
      <AboutSection withLink={false} />
      <WhySection />
      <CtaBand />
    </>
  );
}
