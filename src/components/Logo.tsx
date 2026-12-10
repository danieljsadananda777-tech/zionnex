import { siteConfig } from '../data/siteConfig';
import SmartImage from './SmartImage';

/** ZionNex horizontal logo (original artwork, aspect ratio preserved). */
export default function Logo({ className = 'h-11 sm:h-12' }: { className?: string }) {
  return (
    <SmartImage
      src={siteConfig.images.logo}
      alt="ZionNex IT Solutions"
      className={`${className} w-auto object-contain`}
      fallback={
        <span className={`${className} inline-flex items-center text-lg font-extrabold tracking-tight text-white`}>
          Zion<span className="text-cyan">Nex</span>&nbsp;<span className="font-semibold text-mist/80">IT Solutions</span>
        </span>
      }
    />
  );
}
