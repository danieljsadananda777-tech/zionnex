import LegalPage from '../components/LegalPage';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export default function PrivacyPolicy() {
  usePageMeta('Privacy Policy', 'How ZionNex IT Solutions handles information shared through this website.');
  const { email } = siteConfig;
  return (
    <LegalPage eyebrow="Privacy Policy" title="Privacy Policy">
      <p className="mt-6 text-sm text-mist/60">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}</p>

      <h2>1. Introduction</h2>
      <p>This Privacy Policy explains how ZionNex IT Solutions (“ZionNex”, “we”, “us”) handles information when you visit this website or contact us. Our product Zion Campus may have its own privacy terms, available on its website.</p>

      <h2>2. Information we receive</h2>
      <ul>
        <li><strong>Information you send us:</strong> when you email or call us, or use the contact form, we receive the details you choose to share, such as your name, email address, phone number and message.</li>
        <li><strong>Technical information:</strong> our hosting provider may automatically process basic technical data (such as IP address and browser type) to deliver and secure the website.</li>
      </ul>
      <p>This website does not use advertising or tracking cookies.</p>

      <h2>3. How we use information</h2>
      <ul>
        <li>To respond to your enquiries and communicate with you.</li>
        <li>To provide information about our products and services that you have asked for.</li>
        <li>To maintain the security and proper functioning of the website.</li>
      </ul>

      <h2>4. Sharing of information</h2>
      <p>We do not sell your personal information. We may share it only with service providers who help us operate (for example email or hosting providers), or where required by law.</p>

      <h2>5. Data retention</h2>
      <p>We keep enquiry information only for as long as needed to respond to you and for reasonable record-keeping purposes.</p>

      <h2>6. Your choices</h2>
      <p>You may ask us to access, correct or delete the personal information you have shared with us by emailing <a href={`mailto:${email}`}>{email}</a>.</p>

      <h2>7. Third-party links</h2>
      <p>This website links to other websites, including the Zion Campus platform. Their privacy practices are governed by their own policies.</p>

      <h2>8. Changes to this policy</h2>
      <p>We may update this policy from time to time. The updated version will be posted on this page.</p>

      <h2>9. Contact</h2>
      <p>For privacy questions, contact us at <a href={`mailto:${email}`}>{email}</a>.</p>
    </LegalPage>
  );
}
