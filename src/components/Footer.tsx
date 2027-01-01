import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/site';

export type LegalModalType = 'privacy' | 'terms' | 'disclaimer';

interface FooterProps {
  onOpenLegal: (type: LegalModalType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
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
            <div className="flex flex-col items-start gap-2">
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4B26A] hover:text-[#E5C989] transition-colors"
              >
                <span>YouTube {SITE_CONFIG.youtubeHandle}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9CDD6] hover:text-[#D4B26A] transition-colors"
              >
                <span>Instagram {SITE_CONFIG.youtubeHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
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
              <li><Link to="/videos/" className="hover:text-[#D4B26A] transition-colors">YouTube Videos</Link></li>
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
              <li><button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Privacy Policy</button></li>
              <li><button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Terms of Use</button></li>
              <li><button type="button" onClick={() => onOpenLegal('disclaimer')} className="hover:text-[#D4B26A] transition-colors cursor-pointer">Disclaimer</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs leading-relaxed text-[#A8B0BF]">
          <p className="max-w-2xl">
            Numerology calculators, dream interpretations, and symbolic guides on Spiritual Meaning
            are offered solely for self-reflection, cultural and educational insight, and
            entertainment purposes—not as medical, psychological, legal, or financial advice.
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
