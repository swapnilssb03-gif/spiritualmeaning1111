import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, ArrowRight, FileText, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { OG_IMAGES } from '../config/ogMeta';
import { OFFICIAL_LOGO_SRC } from './BrandMark';
import { SeoHead, buildCanonicalUrl, buildAbsoluteImageUrl, buildOrganizationSchema } from './SeoHead';
import { Breadcrumbs } from './Breadcrumbs';
import { WorkbookFormCard } from './WorkbookFormCard';
import { SocialShareBar } from './SocialShareBar';

const CONTENTS = [
  {
    part: 'Pages 1–6',
    title: 'Find Your Number, The Year of 11 & Closing 2026',
    detail:
      'Opens with a letter for your 2027, a one-minute Personal Year worksheet (1–9, Jan–Dec), a reflection on 2027 as a Universal 11/2 year, and prompts to release 2026 with gratitude.',
  },
  {
    part: 'Pages 7–15',
    title: 'Nine Complete Personal Year Guides (1–9)',
    detail:
      'Dedicated full-page readings for every cycle—from New Beginnings (Start) and Partnership (Nurture) through Completion and Release—with Lean Into, Watch For, journal boxes, and affirmations.',
  },
  {
    part: 'Pages 16–32',
    title: 'My 2027 Vision, 12 Monthly Pages & 4 Quarterly Check-ins',
    detail:
      'Set your word for 2027, then return monthly for Personal Month prompts, priorities, wins, and adjustments—anchored by calm Quarter 1 through Quarter 4 check-ins.',
  },
  {
    part: 'Pages 33–35',
    title: 'Angel Number & Sign Tracker + Letter to Myself',
    detail:
      'Record repeating numbers, dreams, and synchronicities in structured rows, and seal a private letter to open on 31 December 2027.',
  },
];

const WORKBOOK_FAQS = [
  {
    question: 'Is the 35-page 2027 Personal Year Numerology Workbook completely free?',
    answer:
      'Yes. There is no paid upgrade, credit card prompt, or hidden checkout. Spiritual Meaning shares the full 35-page fillable and printable PDF freely for personal reflection.',
  },
  {
    question: 'Can I type directly inside the PDF or print it out?',
    answer:
      'Both. Every white reflection box is fillable inside PDF readers such as Adobe Acrobat Reader (just type and save), and the warm ivory pages also print cleanly for handwriting.',
  },
  {
    question: 'Does this workbook use Master Numbers 11 or 22 for Personal Years?',
    answer:
      'Page 4 explains the convention clearly: this workbook reduces Personal Years cleanly from 1 to 9 across the January–December calendar, while honoring 2027 itself as the Universal Year of 11 (reducing to 2).',
  },
  {
    question: 'How does it pair with the online calculator?',
    answer:
      'Run the free 2027 Personal Year Calculator first to verify your digit reduction automatically, then jump straight to your matching guide page inside the PDF (pages 7–15).',
  },
];

interface WorkbookPageProps {
  onNotify?: (message: string) => void;
  onOpenPrivacy?: () => void;
}

export function WorkbookPage({ onNotify, onOpenPrivacy }: WorkbookPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SeoHead
        title="Free 2027 Personal Year Numerology Workbook (35-Page PDF) | Spiritual Meaning"
        description="Download our free 35-page fillable and printable 2027 Personal Year Numerology Workbook—covering your 1–9 reading, 12 monthly pages, quarterly check-ins, and sign tracker."
        path={SITE_CONFIG.workbook.slug}
        ogImage={OG_IMAGES.workbook}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Free 2027 Workbook', path: SITE_CONFIG.workbook.slug },
        ]}
        schemas={[
          {
            '@type': 'DigitalDocument',
            name: SITE_CONFIG.workbook.title,
            description: SITE_CONFIG.workbook.subtitle,
            url: buildCanonicalUrl(SITE_CONFIG.workbook.slug),
            image: buildAbsoluteImageUrl(OG_IMAGES.workbook.assetPath),
            isAccessibleForFree: true,
            inLanguage: 'en',
            numberOfPages: 35,
            fileFormat: 'application/pdf',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: buildCanonicalUrl(SITE_CONFIG.workbook.slug),
            },
            publisher: buildOrganizationSchema(),
          },
          {
            '@type': 'FAQPage',
            mainEntity: WORKBOOK_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Free 2027 Workbook' }]} />

      {/* Split Landing Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-14 border-b border-[#DFD5C3]">
        {/* Faithful replica cover card matching the uploaded PDF */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-sm overflow-hidden bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/55 p-8 sm:p-10 flex flex-col items-center justify-between text-center celestial-grid-bg">
            <div className="w-full h-full border border-[#D4B26A]/45 p-6 flex flex-col items-center justify-between">
              <img
                src={OFFICIAL_LOGO_SRC}
                alt="Spiritual Meaning official logo"
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
              />
              <div>
                <p className="font-editorial text-6xl sm:text-7xl font-normal text-[#E5C989] leading-none tabular-nums">
                  2027
                </p>
                <p className="mt-2 text-xs tracking-[0.26em] uppercase font-semibold text-[#FAF7F2]">
                  Personal Year
                </p>
                <p className="mt-1 text-[11px] tracking-[0.22em] uppercase text-[#C9CDD6]">
                  Numerology Workbook
                </p>
                <div className="w-16 h-px bg-[#D4B26A]/70 mx-auto my-4" />
                <p className="font-editorial text-lg italic text-[#E5C989]">
                  2027 adds up to 11. What is it asking of you?
                </p>
              </div>
              <p className="text-[11px] text-[#C9CDD6]">
                Find your number · Plan 12 months · Notice your signs
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto lg:mx-0 flex items-center justify-between text-xs text-[#5E6C7A] px-1">
            <span>35 pages · Fillable &amp; printable PDF</span>
            <a
              href={SITE_CONFIG.workbook.directPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#8A651E] hover:text-[#161B2E]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Preview PDF</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8A651E]">
            Free Download · {SITE_CONFIG.workbook.format}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161B2E] leading-[1.06]">
            {SITE_CONFIG.workbook.title}
          </h1>
          <p className="text-base sm:text-lg text-[#5E6C7A] leading-relaxed max-w-2xl">
            {SITE_CONFIG.workbook.subtitle}
          </p>

          <ul className="space-y-2.5 text-sm text-[#2A2F3D] pt-1">
            {[
              '35 thoughtfully typeset ivory & navy pages—zero paywalls, zero upsells',
              'Fillable white boxes for PDF readers or clean print margins for handwriting',
              'Includes Personal Years 1–9, 12 monthly spreads, 4 quarterly check-ins & sign tracker',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#8A651E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-7 space-y-4">
            <WorkbookFormCard tone="light" onOpenPrivacy={onOpenPrivacy} />
            <div className="pt-3 border-t border-[#DFD5C3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E6C7A]">
              <span>Prefer to download straight away?</span>
              <a
                href={SITE_CONFIG.workbook.directPdfUrl}
                download="2027-Personal-Year-Numerology-Workbook.pdf"
                className="inline-flex items-center gap-1.5 font-semibold text-[#161B2E] hover:text-[#8A651E]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Direct PDF Download</span>
              </a>
            </div>
          </div>

          <p className="text-xs text-[#5E6C7A]">
            Don&apos;t know your number yet? Run the{' '}
            <Link
              to="/calculators/2027-personal-year-calculator/"
              className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]"
            >
              free 2027 Personal Year Calculator
            </Link>{' '}
            in thirty seconds.
          </p>

          <SocialShareBar
            title={SITE_CONFIG.workbook.title}
            description="2027 adds up to 11. Grab this free 35-page fillable & printable Personal Year Numerology Workbook."
            path={SITE_CONFIG.workbook.slug}
            imageAssetPath={OG_IMAGES.workbook.assetPath}
            label="Share this free workbook"
            onNotify={onNotify}
          />
        </div>
      </div>

      {/* Inside the Workbook */}
      <div className="mt-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2">
            Table of Contents
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#161B2E]">
            What You&apos;ll Work Through Inside
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTENTS.map((c) => (
            <div key={c.part} className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-7 space-y-2.5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E]">{c.part}</p>
              <h3 className="font-editorial text-2xl font-medium text-[#161B2E]">{c.title}</h3>
              <p className="text-sm leading-relaxed text-[#5E6C7A]">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="mt-16 pt-12 border-t border-[#DFD5C3] max-w-4xl">
        <h2 className="font-editorial text-3xl text-[#161B2E] mb-6">Workbook Questions</h2>
        <div className="divide-y divide-[#DFD5C3] border-y border-[#DFD5C3]">
          {WORKBOOK_FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <h3 className="font-editorial text-xl font-medium text-[#161B2E]">{faq.question}</h3>
                  <ChevronDown className={`w-4 h-4 text-[#8A651E] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && <p className="pb-5 text-sm leading-relaxed text-[#2A2F3D]">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 pt-8 flex flex-wrap items-center gap-6 text-sm">
        <Link to="/angel-numbers/1111-meaning/" className="inline-flex items-center gap-1.5 font-medium text-[#161B2E] hover:text-[#8A651E]">
          <span>Angel Number 1111 Meaning</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/dream-dictionary/moving-house-dream-meaning/" className="inline-flex items-center gap-1.5 font-medium text-[#161B2E] hover:text-[#8A651E]">
          <span>Moving House Dream Meaning</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
