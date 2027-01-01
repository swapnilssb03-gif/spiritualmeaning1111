import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/site';

const NAV_LINKS = [
  { label: 'Calculators', to: '/calculators/' },
  { label: 'Angel Numbers', to: '/angel-numbers/' },
  { label: 'Dream Dictionary', to: '/dream-dictionary/' },
  { label: 'About', to: '/about/' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (target: string) =>
    pathname === target || (target !== '/' && pathname.startsWith(target));

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#DFD5C3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark with Official Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-[#161B2E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E3A] rounded-sm"
        >
          <BrandMark className="w-9 h-9 shrink-0" tone="gold" />
          <span className="font-editorial text-[22px] font-semibold tracking-tight leading-none">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={active ? 'true' : 'false'}
                className={`editorial-link text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E3A] rounded-sm ${
                  active ? 'text-[#161B2E]' : 'text-[#5E6C7A] hover:text-[#161B2E]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={SITE_CONFIG.workbook.slug}
            onClick={() => setMobileOpen(false)}
            className="relative hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] bg-[#161B2E] hover:bg-[#232B45] transition-colors whitespace-nowrap shrink-0 rounded-sm border border-[#161B2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88E3A]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="glowing-nav-star absolute -top-2 -right-2 w-4 h-4 text-[#E5C989] pointer-events-none"
              fill="currentColor"
            >
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
            {SITE_CONFIG.workbook.shortTitle}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#161B2E] border border-[#DFD5C3] rounded-sm bg-[#FAF7F2] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#DFD5C3] bg-[#FAF7F2] px-4 py-5 space-y-1"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block py-2.5 px-3 text-base font-medium rounded-sm transition-colors ${
                  active ? 'bg-[#F2ECE1] text-[#161B2E]' : 'text-[#2A2F3D] hover:bg-[#F2ECE1]/70'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-3 border-t border-[#DFD5C3]">
            <Link
              to={SITE_CONFIG.workbook.slug}
              onClick={() => setMobileOpen(false)}
              className="relative block w-full text-center py-3 px-4 text-sm font-semibold text-[#FAF7F2] bg-[#161B2E] hover:bg-[#232B45] rounded-sm transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="glowing-nav-star absolute -top-2 right-2 w-4 h-4 text-[#E5C989] pointer-events-none"
                fill="currentColor"
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
              {SITE_CONFIG.workbook.shortTitle}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
