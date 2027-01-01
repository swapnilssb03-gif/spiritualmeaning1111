import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/site';

export type LegalModalType = 'privacy' | 'affiliate' | 'terms' | 'disclaimer';

interface FooterProps {
  onOpenLegal: (type: LegalModalType) => void;
  onOpenConsent?: () => void;
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function Footer({ onOpenLegal, onOpenConsent }: FooterProps) {
  return (
    <footer className="bg-[#111625] text-[#FAF7F2] border-t border-[#D4B26A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF7F2]/10">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 text-[#FAF7F2]">
              <BrandMark className="w-16 h-16" tone="light" />
              <span className="font-editorial text-2xl font-medium tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#C9CDD6] max-w-sm">
              {SITE_CONFIG.tagline}. Thoughtful guides blending symbolism, psychology, history,
              and grounded self-reflection.
            </p>
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#FAF7F2] bg-[#FAF7F2]/5 hover:bg-[#D4B26A]/15 hover:text-[#D4B26A] border border-[#FAF7F2]/15 hover:border-[#D4B26A]/50 rounded-sm transition-colors"
                >
                  <YouTubeIcon />
                  <span>YouTube</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#FAF7F2] bg-[#FAF7F2]/5 hover:bg-[#D4B26A]/15 hover:text-[#D4B26A] border border-[#FAF7F2]/15 hover:border-[#D4B26A]/50 rounded-sm transition-colors"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#FAF7F2] bg-[#FAF7F2]/5 hover:bg-[#D4B26A]/15 hover:text-[#D4B26A] border border-[#FAF7F2]/15 hover:border-[#D4B26A]/50 rounded-sm transition-colors"
                >
                  <FacebookIcon />
                  <span>Facebook</span>
                </a>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm text-[#D4B26A] hover:text-[#E5C989] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-editorial text-lg text-[#FAF7F2] tracking-wide">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#C9CDD6]">
              <li><Link to="/angel-numbers/" className="hover:text-[#D4B26A] transition-colors">Angel Numbers</Link></li>
              <li><Link to="/dream-dictionary/" className="hover:text-[#D4B26A] transition-colors">Dream Dictionary</Link></li>
              <li><Link to="/calculators/" className="hover:text-[#D4B26A] transition-colors">Free Calculators</Link></li>
              <li><Link to="/free-2027-workbook/" className="hover:text-[#D4B26A] transition-colors">Free 2027 Workbook</Link></li>
            </ul>
          </div>

          {/* Calculators */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-editorial text-lg text-[#FAF7F2] tracking-wide">Interactive Tools</h3>
            <ul className="space-y-2.5 text-sm text-[#C9CDD6]">
              <li><Link to="/calculators/2027-personal-year-calculator/" className="hover:text-[#D4B26A] transition-colors">2027 Personal Year Calculator</Link></li>
              <li><Link to="/calculators/angel-number-decoder/" className="hover:text-[#D4B26A] transition-colors">Angel Number Decoder</Link></li>
              <li><Link to="/calculators/name-numerology-calculator/" className="hover:text-[#D4B26A] transition-colors">Name Numerology Calculator</Link></li>
              <li><Link to="/calculators/life-path-compatibility-calculator/" className="hover:text-[#D4B26A] transition-colors">Compatibility Calculator</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-editorial text-lg text-[#FAF7F2] tracking-wide">Editorial</h3>
            <ul className="space-y-2.5 text-sm text-[#C9CDD6]">
              <li><Link to="/about/" className="hover:text-[#D4B26A] transition-colors">About &amp; Method</Link></li>
              <li><Link to="/workbook-leads/" className="hover:text-[#D4B26A] transition-colors">Workbook Leads</Link></li>
              <li><button type="button" onClick={() => onOpenLegal('affiliate')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Affiliate Disclosure</button></li>
              <li><button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Privacy Policy</button></li>
              <li><button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Terms of Use</button></li>
              <li><button type="button" onClick={() => onOpenLegal('disclaimer')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Disclaimer</button></li>
              {onOpenConsent && (
                <li><button type="button" onClick={onOpenConsent} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Privacy Choices</button></li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs leading-relaxed text-[#A8B0BF]">
          <p className="max-w-2xl">
            Numerology calculators, dream interpretations, and symbolic guides on Spiritual Meaning
            are offered solely for self-reflection, cultural and educational insight, and
            entertainment purposes—not as medical, psychological, legal, or financial advice. Some
            links may be affiliate links supporting free guides at no extra cost to you. Analytics
            are used strictly to improve content and promotions—never for data sale.
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
