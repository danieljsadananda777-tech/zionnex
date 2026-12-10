import { Phone } from 'lucide-react';
import type { TeamMember } from '../data/content';
import SmartImage from './SmartImage';
import Reveal from './Reveal';

function initials(name: string) {
  return name.replace(/^Dr\.?\s*/, '').split(/\s+/).map((p) => p[0]).slice(0, 2).join('');
}

export default function TeamCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
      <article className="gradient-border card-lift group relative flex h-full flex-col overflow-hidden rounded-[28px] p-3 shadow-[0_20px_60px_-30px_rgba(7,20,38,0.45)]">
        <div className="flex justify-center pt-8">
          <div className="relative h-60 w-60 sm:h-64 sm:w-64">
            <div className="portrait-ring absolute inset-0 rounded-full" aria-hidden />
            <div className="portrait-orbit absolute -inset-3 rounded-full border border-dashed border-cyan/25" aria-hidden>
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_14px_3px_rgba(34,211,238,0.7)]" />
            </div>
            <div className="absolute inset-1.5 overflow-hidden rounded-full bg-navy-800">
              <SmartImage
                src={member.image}
                alt={`Portrait of ${member.name}, ${member.role}`}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-[1.05]"
                fallback={
                  <div className="bg-hero flex h-full w-full items-center justify-center text-5xl font-extrabold text-white/80">
                    {initials(member.name)}
                  </div>
                }
              />
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center px-4 pb-4 pt-8 text-center sm:px-5">
          <h3 className="text-2xl font-extrabold tracking-tight text-white">{member.name}</h3>
          <p className="mt-1 text-sm font-bold text-gradient-blue">{member.role}</p>
          <p className="mt-4 flex-1 text-[15px] leading-relaxed text-mist/75">{member.bio}</p>
          <a
            href={`tel:${member.phone.tel}`}
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-white/5 py-2 pl-2 pr-5 text-sm font-bold text-white transition hover:border-cyan/60 hover:bg-cyan/10"
            aria-label={`Call ${member.name} on ${member.phone.label}`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan text-white">
              <Phone size={15} />
            </span>
            {member.phone.label}
          </a>
        </div>
      </article>
    </Reveal>
  );
}
