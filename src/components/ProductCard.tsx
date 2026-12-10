import type { IconItem } from '../data/content';
import Reveal from './Reveal';

interface ProductCardProps {
  item: IconItem;
  index?: number;
  variant?: 'light' | 'dark' | 'compact';
}

/** Icon + title + description card used for features, solutions and principles. */
export default function ProductCard({ item, index = 0, variant = 'light' }: ProductCardProps) {
  const Icon = item.icon;

  if (variant === 'compact') {
    return (
      <Reveal delay={(index % 5) * 0.05} className="h-full">
        <div className="gradient-border-dark group flex h-full items-start gap-3.5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(34,211,238,0.45)]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand/40 to-cyan/20 text-cyan ring-1 ring-cyan/20 transition group-hover:scale-110">
            <Icon size={19} />
          </span>
          <div>
            <h3 className="text-[15px] font-bold text-white">{item.title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-mist/65">{item.description}</p>
          </div>
        </div>
      </Reveal>
    );
  }

  const dark = variant === 'dark';
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article
        className={`group relative h-full overflow-hidden rounded-3xl p-7 card-lift sm:p-8 ${
          dark ? 'gradient-border-dark' : 'gradient-border shadow-[0_10px_40px_-24px_rgba(7,20,38,0.35)]'
        }`}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-electric/25 to-cyan/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden
        />
        <span
          className={`relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
            dark ? 'bg-gradient-to-br from-brand to-cyan/80 shadow-cyan/20' : 'bg-gradient-to-br from-brand to-electric shadow-brand/30'
          }`}
        >
          <Icon size={24} />
        </span>
        <h3 className={`relative mt-6 text-lg font-bold sm:text-xl ${dark ? 'text-white' : 'text-white'}`}>{item.title}</h3>
        <p className={`relative mt-3 text-[15px] leading-relaxed ${dark ? 'text-mist/70' : 'text-mist/75'}`}>{item.description}</p>
      </article>
    </Reveal>
  );
}
