import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  dark?: boolean;
  as?: 'h1' | 'h2';
}

export default function SectionHeading({ eyebrow, title, description, align = 'center', dark = false, as = 'h2' }: SectionHeadingProps) {
  const Tag = as;
  const centered = align === 'center';
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && (
        <span className={`eyebrow ${dark ? 'text-cyan' : 'text-cyan'}`}>
          <span className={`h-px w-6 ${dark ? 'bg-cyan' : 'bg-cyan'}`} aria-hidden />
          {eyebrow}
        </span>
      )}
      <Tag
        className={`mt-4 text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-white'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-mist/80' : 'text-mist/75'}`}>{description}</p>
      )}
    </Reveal>
  );
}
