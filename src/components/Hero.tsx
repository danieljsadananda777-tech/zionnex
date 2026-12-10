import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Code2, Activity, ShieldCheck, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { siteConfig } from '../data/siteConfig';
import SmartImage from './SmartImage';

const ease = [0.22, 1, 0.36, 1] as const;

function Floating({ className, delay = 0, distance = 12, duration = 6, children }: {
  className: string; delay?: number; distance?: number; duration?: number; children: ReactNode;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -distance, 0] }}
      transition={{
        opacity: { duration: 0.8, delay: 0.5 + delay },
        scale: { duration: 0.8, delay: 0.5 + delay, ease },
        y: { duration, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Abstract technology composition built entirely from CSS + the ZionNex emblem. */
function TechComposition() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
      {/* rings */}
      <div className="absolute inset-[6%] rounded-full border border-dashed border-electric/25 animate-spin-slow" />
      <div className="absolute inset-[18%] rounded-full border border-cyan/20 animate-spin-rev">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_18px_4px_rgba(34,211,238,0.7)]" />
      </div>
      <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.45),rgba(7,20,38,0)_70%)] blur-xl" />

      {/* center emblem */}
      <motion.div
        className="absolute inset-[27%] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease }}
      >
        <SmartImage
          src={siteConfig.images.emblem}
          alt=""
          className="h-full w-full object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.55)]"
          fallback={<div className="h-2/3 w-2/3 rounded-full bg-gradient-to-br from-brand to-cyan opacity-70" />}
        />
      </motion.div>

      {/* floating interface cards */}
      <Floating className="left-0 top-[8%] w-[50%] sm:w-[42%]" delay={0}>
        <div className="glass rounded-2xl p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-mist/80 sm:text-xs">
            <Code2 size={14} className="text-cyan" /> build.ts
          </div>
          <pre className="mt-2.5 overflow-hidden font-mono text-[10px] leading-relaxed text-mist/90 sm:text-[11.5px]">
<span className="text-cyan">const</span> future = <span className="text-electric">build</span>({'{'}{'\n'}  ideas, <span className="text-sky-300">purpose</span>{'\n'}{'}'});
          </pre>
        </div>
      </Floating>

      <Floating className="right-0 top-[20%] w-[44%] sm:w-[36%]" delay={1.2} distance={14} duration={7}>
        <div className="glass rounded-2xl p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-mist/80 sm:text-xs">
            <span className="flex items-center gap-1.5"><Activity size={14} className="text-cyan" /> Activity</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]" />
          </div>
          <div className="mt-3 flex h-12 items-end gap-1.5 sm:h-14">
            {[40, 65, 45, 80, 60, 95, 75].map((h, i) => (
              <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand to-cyan" style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }} />
            ))}
          </div>
        </div>
      </Floating>

      <Floating className="bottom-[10%] left-[4%] w-[50%] sm:w-[40%]" delay={0.6} distance={10} duration={6.5}>
        <div className="glass flex items-center gap-3 rounded-2xl p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
            <CheckCircle2 size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold leading-tight text-white sm:text-xs">Deployment ready</p>
            <p className="text-[10px] text-mist/60 sm:text-[11px]">All checks passed</p>
          </div>
        </div>
      </Floating>

      <Floating className="bottom-[4%] right-[2%] w-[46%] sm:w-[38%]" delay={1.8} distance={12} duration={8}>
        <div className="glass rounded-2xl p-3.5 shadow-2xl shadow-black/30 sm:p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-mist/80 sm:text-xs">
            <ShieldCheck size={14} className="text-cyan" /> Secure &amp; scalable
          </div>
          <div className="mt-3 space-y-2">
            <span className="block h-1.5 w-full rounded-full bg-white/10"><span className="block h-full w-4/5 rounded-full bg-gradient-to-r from-brand to-cyan" /></span>
            <span className="block h-1.5 w-full rounded-full bg-white/10"><span className="block h-full w-3/5 rounded-full bg-gradient-to-r from-brand to-cyan" /></span>
          </div>
        </div>
      </Floating>

      {/* geometric accents */}
      <span className="absolute left-[46%] top-[2%] h-3 w-3 rotate-45 border border-cyan/60" />
      <span className="absolute bottom-[34%] right-[6%] h-2 w-2 rounded-full bg-electric shadow-[0_0_12px_3px_rgba(59,130,246,0.7)]" />
      <span className="absolute bottom-[40%] left-[2%] h-4 w-4 rounded-full border border-electric/50" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="bg-hero relative isolate overflow-hidden pt-[84px]">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div className="orb animate-drift -z-10 -left-20 top-20 h-72 w-72 bg-brand/30" aria-hidden />
      <div className="orb animate-drift-slow -z-10 bottom-0 right-0 h-96 w-96 bg-cyan/15" aria-hidden />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-cyan sm:text-xs"
          >
            <Sparkles size={14} /> Innovation • Technology • Digital Solutions
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-7 text-[2.5rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.1rem]"
          >
            Building Technology.
            <br />
            <span className="text-gradient">Empowering Possibilities.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist/80 sm:text-lg lg:mx-0"
          >
            We build practical software products and digital solutions that empower institutions, simplify operations and create better digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Link to="/products" className="btn-primary">
              Explore Our Products <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn-ghost">Let's Connect</Link>
          </motion.div>
        </div>

        <TechComposition />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
    </section>
  );
}
