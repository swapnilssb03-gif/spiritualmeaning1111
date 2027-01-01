import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WorkbookFormCard } from './WorkbookFormCard';

export function WorkbookBanner({ onOpenPrivacy }: { onOpenPrivacy?: () => void }) {
  return (
    <section className="relative bg-[#111625] text-[#FAF7F2] celestial-grid-bg border-y border-[#D4B26A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4B26A]">
              Free Centerpiece Guide · {SITE_CONFIG.workbook.pagesEstimate}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF7F2] leading-[1.1]">
              {SITE_CONFIG.workbook.title}
            </h2>
            <p className="text-sm sm:text-base text-[#C9CDD6] leading-relaxed max-w-xl">
              {SITE_CONFIG.workbook.subtitle}
            </p>
            <Link
              to={SITE_CONFIG.workbook.slug}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4B26A] hover:text-[#FAF7F2] transition-colors pt-1"
            >
              <span>Preview workbook contents</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <WorkbookFormCard tone="dark" onOpenPrivacy={onOpenPrivacy} />
          </div>
        </div>
      </div>
    </section>
  );
}
