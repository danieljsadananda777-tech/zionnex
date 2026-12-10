import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mail, Phone, Cpu, MessagesSquare } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { campusFeatures, principles, solutions, team, whyZionNex } from '../data/content';
import SectionHeading from './SectionHeading';
import ProductCard from './ProductCard';
import TeamCard from './TeamCard';
import ContactForm from './ContactForm';
import CampusDashboard from './CampusDashboard';
import SmartImage from './SmartImage';
import Reveal from './Reveal';

const container = 'mx-auto max-w-7xl px-5 sm:px-8';

/* ------------------------------------------------------------------ ABOUT */
export function AboutSection({ withLink = true }: { withLink?: boolean }) {
  return (
    <section id="about" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="orb -right-40 top-10 h-96 w-96 bg-cyan/10" aria-hidden />
      <div className={`${container} relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <SectionHeading
            align="left"
            eyebrow="About ZionNex"
            title="Technology With Purpose. Innovation With Impact."
            description="ZionNex IT Solutions is an emerging technology venture focused on developing meaningful software products and digital solutions. We believe technology should solve real problems, simplify complex processes and create opportunities for growth."
          />
          <Reveal delay={0.15}>
            <div className="bg-navy-glow relative mt-10 flex items-center gap-5 overflow-hidden rounded-3xl p-6 sm:p-7">
              <div className="grid-lines absolute inset-0" aria-hidden />
              <SmartImage
                src={siteConfig.images.icon}
                alt="ZionNex emblem"
                loading="lazy"
                className="relative h-20 w-20 shrink-0 object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] sm:h-24 sm:w-24"
                fallback={<span className="relative h-20 w-20 shrink-0 rounded-2xl bg-gradient-to-br from-brand to-cyan" />}
              />
              <p className="relative text-base font-semibold leading-relaxed text-mist sm:text-lg">
                “{siteConfig.tagline}”
              </p>
            </div>
          </Reveal>
          {withLink && (
            <Reveal delay={0.2}>
              <Link to="/about" className="btn-outline mt-8">
                More about us <ArrowRight size={16} />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="space-y-5">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="gradient-border card-lift group flex items-start gap-5 rounded-3xl p-6 shadow-[0_10px_40px_-24px_rgba(7,20,38,0.3)] sm:p-7">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-cyan text-white shadow-lg shadow-brand/30 transition-transform duration-500 group-hover:scale-110">
                    <Icon size={24} />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-cyan">0{i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-mist/75">{p.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      {/* Our foundation */}
      <div className={`${container} relative mt-20`}>
        <Reveal>
          <div className="bg-navy-glow relative overflow-hidden rounded-[32px] px-6 py-14 text-center ring-1 ring-cyan/20 sm:px-12">
            <div className="grid-lines absolute inset-0" aria-hidden />
            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow text-cyan">Our Foundation • Our Purpose</p>
              <h3 className="text-gradient mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">Let Your Light Shine.</h3>
              <figure className="mt-8">
                <blockquote className="text-lg italic leading-relaxed text-mist sm:text-2xl">
                  “Let your light shine before others, that they may see your good deeds and glorify your Father in heaven.”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold text-cyan">Matthew 5:16 (NIV)</figcaption>
              </figure>
              <div className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-cyan to-transparent" aria-hidden />
              <h4 className="mt-10 text-xl font-bold text-white sm:text-2xl">Innovation With Purpose. Progress With Grace.</h4>
              <p className="mt-4 leading-relaxed text-mist/80 sm:text-lg">
                We believe the knowledge, creativity and opportunities entrusted to us by God should be used to build meaningful solutions, empower people and contribute positively to society. All glory belongs to Him.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ ZION CAMPUS */
export function CampusLogo({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <SmartImage
      src={siteConfig.images.zionCampusLogo}
      alt="Zion Campus logo"
      loading="lazy"
      className={`${className} rounded-full object-contain shadow-[0_0_50px_-5px_rgba(34,211,238,0.45)] ring-1 ring-cyan/30`}
      fallback={
        <span className={`${className} flex items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan text-center text-sm font-extrabold text-white`}>
          Zion Campus
        </span>
      }
    />
  );
}

export function CampusShowcase({ showDetailsLink = true }: { showDetailsLink?: boolean }) {
  const { product } = siteConfig;
  return (
    <section id="products" className="bg-hero relative isolate overflow-hidden py-20 sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div className="orb animate-drift -z-10 left-1/3 top-1/4 h-[28rem] w-[28rem] bg-brand/25" aria-hidden />

      <div className={container}>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow text-cyan"><span className="h-px w-6 bg-cyan" aria-hidden />Featured Product</span>
            <div className="mt-6 flex items-center gap-5">
              <CampusLogo className="h-20 w-20 sm:h-24 sm:w-24" />
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{product.name}</h2>
                <p className="mt-1.5 text-xs font-semibold text-cyan sm:text-sm">{product.category}</p>
              </div>
            </div>
            <h3 className="text-gradient mt-8 text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.6rem]">
              Transforming the Way Institutions Manage Learning.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-mist/80 sm:text-lg">
              Zion Campus is a modern Learning Management System designed to help educational institutions manage digital learning experiences through a unified platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit Zion Campus <ExternalLink size={16} />
              </a>
              {showDetailsLink && (
                <Link to="/products/zion-campus" className="btn-ghost">
                  Product details <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <CampusDashboard />
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <h3 className="text-xl font-bold text-white sm:text-2xl">Platform capabilities</h3>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-cyan/40 to-transparent sm:block" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {campusFeatures.map((f, i) => (
              <ProductCard key={f.title} item={f} index={i} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- SOLUTIONS */
export function SolutionsSection({ withLink = true }: { withLink?: boolean }) {
  return (
    <section id="solutions" className="relative overflow-hidden bg-navy-800 py-20 sm:py-28">
      <div className="orb -left-40 bottom-0 h-96 w-96 bg-cyan/10" aria-hidden />
      <div className={`${container} relative`}>
        <SectionHeading
          eyebrow="Our Solutions"
          title="Technology Solutions That Move Businesses Forward."
          description="From idea to working product, we design and build software that fits the way you work."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <ProductCard key={s.title} item={s} index={i} />
          ))}
        </div>
        {withLink && (
          <Reveal className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">
              Discuss your requirement <ArrowRight size={16} />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- WHY */
export function WhySection() {
  return (
    <section className="bg-navy-glow relative isolate overflow-hidden py-20 sm:py-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div className="orb animate-drift -z-10 right-0 top-0 h-80 w-80 bg-cyan/15" aria-hidden />
      <div className="orb animate-drift-slow -z-10 bottom-0 left-10 h-80 w-80 bg-brand/25" aria-hidden />
      <div className={container}>
        <SectionHeading
          dark
          eyebrow="Why ZionNex?"
          title="Designed Around Real-World Needs."
          description="The principles that shape how we think, design and build."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyZionNex.map((w, i) => (
            <ProductCard key={w.title} item={w} index={i} variant="dark" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- TEAM */
export function TeamSection() {
  return (
    <section id="team" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="orb left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 bg-cyan/10" aria-hidden />
      <div className={`${container} relative`}>
        <SectionHeading
          eyebrow="Our Team"
          title="The People Behind ZionNex."
          description="A focused leadership team committed to building practical, dependable technology."
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
          {team.map((m, i) => (
            <TeamCard key={m.name} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- CONTACT */
export function ContactSection() {
  const { email, contacts } = siteConfig;
  return (
    <section id="contact" className="relative overflow-hidden bg-navy-800 py-20 sm:py-28">
      <div className="orb -right-32 top-20 h-96 w-96 bg-cyan/10" aria-hidden />
      <div className={`${container} relative`}>
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Meaningful."
          description="Have an idea, need a technology solution or want to explore Zion Campus? We'd love to hear from you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-6">
            <Reveal>
              <div className="bg-navy-glow relative overflow-hidden rounded-[28px] p-7 sm:p-8">
                <div className="grid-lines absolute inset-0" aria-hidden />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-cyan text-white"><MessagesSquare size={22} /></span>
                  <h3 className="mt-5 text-xl font-bold text-white">General Enquiries</h3>
                  <ul className="mt-5 space-y-3.5">
                    <li>
                      <a href={`mailto:${email}`} className="flex items-center gap-3 break-all text-mist/85 transition hover:text-cyan">
                        <Mail size={18} className="shrink-0 text-cyan" /> {email}
                      </a>
                    </li>
                    <li>
                      <a href={`tel:${contacts.primary.tel}`} className="flex items-center gap-3 text-mist/85 transition hover:text-cyan">
                        <Phone size={18} className="shrink-0 text-cyan" /> {contacts.primary.label}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="gradient-border rounded-[28px] p-7 shadow-[0_10px_40px_-24px_rgba(7,20,38,0.3)] sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-electric text-white"><Cpu size={22} /></span>
                <h3 className="mt-5 text-xl font-bold text-white">Technology &amp; Product Enquiries</h3>
                <p className="mt-2 text-sm text-mist/60">Contact: <span className="font-semibold text-white">Dr. SunderRaj</span>, IT Director</p>
                <a href={`tel:${contacts.itDirector.tel}`} className="mt-5 flex items-center gap-3 font-semibold text-white transition hover:text-cyan">
                  <Phone size={18} className="shrink-0 text-cyan" /> {contacts.itDirector.label}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- CTA BAND */
export function CtaBand() {
  return (
    <section className="bg-navy-900 py-16 sm:py-20">
      <div className={container}>
        <Reveal>
          <div className="bg-hero relative isolate overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-12">
            <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
            <div className="orb animate-drift -z-10 left-1/2 top-0 h-72 w-72 -translate-x-1/2 bg-cyan/20" aria-hidden />
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl">
              Have an idea worth building?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-mist/80">Tell us what you need — we’ll help you turn it into practical, working software.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">Let's Connect <ArrowRight size={16} /></Link>
              <a href={siteConfig.product.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Explore Zion Campus <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}