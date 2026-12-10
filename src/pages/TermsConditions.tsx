import LegalPage from '../components/LegalPage';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export default function TermsConditions() {
  usePageMeta('Terms & Conditions', 'Terms and conditions for using the ZionNex IT Solutions website.');
  const { email } = siteConfig;
  return (
    <LegalPage eyebrow="Terms & Conditions" title="Terms & Conditions">
      <p className="mt-6 text-sm text-mist/60">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}</p>

      <h2>1. Acceptance of terms</h2>
      <p>By accessing and using this website, you agree to these Terms &amp; Conditions. If you do not agree, please do not use the website.</p>

      <h2>2. Use of the website</h2>
      <ul>
        <li>You may use this website for lawful, informational purposes only.</li>
        <li>You must not attempt to disrupt, damage or gain unauthorised access to the website or its systems.</li>
      </ul>

      <h2>3. Intellectual property</h2>
      <p>The ZionNex and Zion Campus names, logos and website content are the property of ZionNex IT Solutions unless stated otherwise, and may not be reproduced without permission.</p>

      <h2>4. Products and services</h2>
      <p>Information about our products and services is provided for general information. Use of Zion Campus or any other product is governed by the separate terms applicable to that product or agreed with us.</p>

      <h2>5. Accuracy of information</h2>
      <p>We try to keep the information on this website accurate and up to date, but we do not guarantee that it is complete or error-free, and it may change without notice.</p>

      <h2>6. External links</h2>
      <p>This website may contain links to external websites. We are not responsible for their content or practices.</p>

      <h2>7. Limitation of liability</h2>
      <p>To the extent permitted by law, ZionNex IT Solutions is not liable for any loss arising from the use of, or inability to use, this website.</p>

      <h2>8. Changes to these terms</h2>
      <p>We may revise these terms at any time. Continued use of the website means you accept the revised terms.</p>

      <h2>9. Contact</h2>
      <p>Questions about these terms can be sent to <a href={`mailto:${email}`}>{email}</a>.</p>
    </LegalPage>
  );
}
