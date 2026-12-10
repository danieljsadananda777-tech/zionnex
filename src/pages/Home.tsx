import Hero from '../components/Hero';
import { AboutSection, CampusShowcase, ContactSection, SolutionsSection, TeamSection, WhySection } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';
import { siteConfig } from '../data/siteConfig';

export default function Home() {
  usePageMeta('', `${siteConfig.description} Home of Zion Campus, a modern Learning Management System.`);
  return (
    <>
      <Hero />
      <AboutSection />
      <CampusShowcase />
      <SolutionsSection />
      <WhySection />
      <TeamSection />
      <ContactSection />
    </>
  );
}
