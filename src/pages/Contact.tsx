import PageHeader from '../components/PageHeader';
import { ContactSection } from '../components/Sections';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Contact() {
  usePageMeta('Contact', 'Contact ZionNex IT Solutions by email at zionnexitsolutions@gmail.com or phone +91 8431955548.');
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in Touch With ZionNex." description="Questions, ideas or product enquiries — reach us by email, phone or the form below." />
      <ContactSection />
    </>
  );
}
