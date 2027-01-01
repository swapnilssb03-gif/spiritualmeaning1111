import { SITE_CONFIG } from '../config/site';

export const OFFICIAL_LOGO_SRC = SITE_CONFIG.logoPath;

export function BrandMark({
  className = 'w-9 h-9',
  tone = 'gold',
}: {
  className?: string;
  tone?: 'gold' | 'light' | 'dark';
}) {
  const onDarkSurface = tone === 'light';

  if (onDarkSurface) {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${className}`}>
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="Spiritual Meaning emblem"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-[1.16]"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-full bg-[#111625] overflow-hidden ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Spiritual Meaning emblem"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain scale-[1.14]"
      />
    </span>
  );
}

export function EditorialCoverArt({
  variant,
  number,
  subtitle,
}: {
  variant: 'navy-gold' | 'parchment-arch' | 'sage-compass';
  number: string;
  subtitle: string;
}) {
  const bg =
    variant === 'navy-gold'
      ? 'bg-[#111625] text-[#FAF7F2]'
      : variant === 'sage-compass'
        ? 'bg-[#E9ECEE] text-[#161B2E]'
        : 'bg-[#F2ECE1] text-[#161B2E]';

  const stroke = variant === 'navy-gold' ? '#D4B26A' : '#8A651E';
  const muted = variant === 'navy-gold' ? 'text-[#C8C3B8]' : 'text-[#5E6C7A]';

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-between p-6 overflow-hidden ${bg}`}>
      <svg
        viewBox="0 0 240 320"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="208" height="288" stroke={stroke} strokeWidth="0.75" />
        <circle cx="120" cy="156" r="76" stroke={stroke} strokeWidth="0.75" />
        <circle cx="120" cy="156" r="54" stroke={stroke} strokeWidth="0.5" strokeDasharray="3 4" />
        <path d="M120 52V260M36 156H204" stroke={stroke} strokeWidth="0.5" />
        <path d="M120 80L174 156L120 232L66 156L120 80Z" stroke={stroke} strokeWidth="0.8" />
      </svg>
      <span className={`relative text-[11px] tracking-[0.2em] uppercase ${muted}`}>Spiritual Meaning</span>
      <span className="relative font-editorial text-5xl md:text-6xl font-normal tracking-tight tabular-nums">
        {number}
      </span>
      <span className={`relative text-xs text-center font-editorial italic max-w-[180px] ${muted}`}>
        {subtitle}
      </span>
    </div>
  );
}
