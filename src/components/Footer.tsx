import { Link } from 'react-router-dom';
import { Mail, Phone, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();
  const { contacts, email, product } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-mist/75">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
      <div className="orb -top-40 left-1/4 h-80 w-80 bg-brand/20" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo className="h-20" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            A technology venture building practical software products, scalable digital platforms and technology solutions.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition hover:text-cyan">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Product</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/products/zion-campus" className="transition hover:text-cyan">Zion Campus</Link></li>
            <li>
              <a href={product.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-cyan">
                zioncampus.zionnex.com <ExternalLink size={13} />
              </a>
            </li>
            <li><Link to="/solutions" className="transition hover:text-cyan">Our Solutions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`mailto:${email}`} className="flex items-start gap-3 break-all transition hover:text-cyan">
                <Mail size={17} className="mt-0.5 shrink-0 text-cyan" /> {email}
              </a>
            </li>
            <li>
              <a href={`tel:${contacts.itDirector.tel}`} className="flex items-start gap-3 transition hover:text-cyan">
                <Phone size={17} className="mt-0.5 shrink-0 text-cyan" />
                <span>{contacts.itDirector.label}<span className="block text-xs text-mist/50">Dr. SunderRaj</span></span>
              </a>
            </li>
            <li>
              <a href={`tel:${contacts.primary.tel}`} className="flex items-start gap-3 transition hover:text-cyan">
                <Phone size={17} className="mt-0.5 shrink-0 text-cyan" />
                <span>{contacts.primary.label}<span className="block text-xs text-mist/50">Daniel J Sadananda</span></span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs sm:flex-row sm:px-8 sm:text-sm">
          <p>© {year} ZionNex IT Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="transition hover:text-cyan">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-cyan">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
