/**
 * Central place for every company detail used across the site.
 * Update values here and they change everywhere.
 */
const base = import.meta.env.BASE_URL; // './' — keeps paths working on any host/sub-folder

export const siteConfig = {
  name: 'ZionNex IT Solutions',
  shortName: 'ZionNex',
  tagline: 'Building a strong foundation for the future through technology.',
  description:
    'ZionNex IT Solutions is a technology venture focused on developing practical software products, scalable digital platforms and technology solutions.',

  email: 'zionnexitsolutions@gmail.com',

  contacts: {
    primary: { label: '+91 8431955548', tel: '+918431955548' },
    itDirector: { label: '+91 97408 02299', tel: '+919740802299' },
  },

  product: {
    name: 'Zion Campus',
    url: 'https://zioncampus.zionnexitsolutions.com',
    category: 'Learning Management System | Educational Technology',
  },

  images: {
    logo: `${base}assets/zionnex-logo.webp`, // horizontal logo, transparent (for dark backgrounds)
    logoDark: `${base}assets/zionnex-logo-dark.webp`, // horizontal logo on starfield
    icon: `${base}assets/zionnex-icon.png`, // "Z" mark, transparent
    iconDark: `${base}assets/zionnex-icon-dark.webp`, // "Z" mark on dark square
    emblem: `${base}assets/zionnex-emblem.webp`, // "Z" mark in galaxy circle
    zionCampusLogo: `${base}assets/zion-campus-logo.webp`,
    daniel: `${base}assets/daniel-profile.jpg`,
    sunderraj: `${base}assets/sunderraj-profile.jpg`,
  },

  /**
   * Contact form delivery — messages are emailed to `siteConfig.email`. No backend needed.
   *
   * provider options:
   *  'formsubmit' — works with NO sign-up (default). The very first submission sends an
   *                 "Activate Form" email to the inbox above; click it once and every later
   *                 message is delivered. Until then visitors see an error with the email address.
   *  'web3forms'  — recommended for production (spam filtering, dashboard). Get a free access key at
   *                 https://web3forms.com by entering the company email, then paste it in `web3formsAccessKey`.
   *  'formspree'  — create a form at https://formspree.io and paste its form ID in `formspreeId`.
   *  'mailto'     — no service: opens the visitor's own email app with the message pre-filled.
   */
  contactForm: {
    provider: 'formsubmit' as 'formsubmit' | 'web3forms' | 'formspree' | 'mailto',
    web3formsAccessKey: '78d8d2be-3af5-48dc-85f8-b08658cb482a',
    formspreeId: '',
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Our Team', to: '/team' },
    { label: 'Contact', to: '/contact' },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
