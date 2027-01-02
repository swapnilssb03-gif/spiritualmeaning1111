import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Sparkles,
  BookOpen,
  Users,
  ChevronDown,
} from 'lucide-react';
import { ANGEL_NUMBERS, getAngelByNumber } from '../data/angelNumbers';
import { DREAM_SYMBOLS } from '../data/dreamSymbols';
import { CALCULATORS } from '../data/calculators';
import { FAQS } from '../data/faqs';
import { SITE_CONFIG, withBase } from '../config/site';
import { OG_IMAGES } from '../config/ogMeta';
import { SeoHead, buildCanonicalUrl, buildOrganizationSchema, buildAbsoluteImageUrl } from './SeoHead';
import { WorkbookBanner } from './WorkbookBanner';
import { SocialShareBar } from './SocialShareBar';
import { DreamSymbolMedallion } from './DreamSymbolIcon';

const TOOL_ICONS = {
  'life-path': Compass,
  'angel-decoder': Sparkles,
  'name-vibration': BookOpen,
  compatibility: Users,
} as const;

interface HomeViewProps {
  onNotify?: (message: string) => void;
  onOpenPrivacy?: () => void;
}

export function HomeView({ onNotify, onOpenPrivacy }: HomeViewProps) {
  const navigate = useNavigate();
  const [lookup, setLookup] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = lookup.trim();
    if (!trimmed) {
      navigate('/angel-numbers/');
      return;
    }

    const digits = trimmed.replace(/\D/g, '');
    if (digits && /^\d[\d: ]*$/.test(trimmed)) {
      const exact = getAngelByNumber(digits);
      if (exact) {
        navigate(`/angel-numbers/${exact.slug}/`);
      } else {
        navigate('/calculators/angel-number-decoder/', { state: { prefillAngel: digits } });
      }
      return;
    }

    const q = trimmed.toLowerCase();
    const dreamMatch = DREAM_SYMBOLS.find(
      (d) => d.symbol.toLowerCase().includes(q) || d.slug.includes(q)
    );
    navigate(dreamMatch ? `/dream-dictionary/${dreamMatch.slug}/` : '/dream-dictionary/');
  };

  const flagshipAngels = ANGEL_NUMBERS.filter((a) =>
    ['111', '222', '444', '555', '777', '1111'].includes(a.number)
  );
  const flagshipDreams = DREAM_SYMBOLS.slice(0, 6);

  return (
    <div>
      <SeoHead
        title="Spiritual Meaning – Dreams, Angel Numbers & Numerology"
        description="Decode your dreams, angel numbers, and divine signs with research-informed guides, free numerology calculators, and the Free 2027 Personal Year Workbook."
        path="/"
        ogImage={OG_IMAGES.home}
        schemas={[
          buildOrganizationSchema(),
          {
            '@type': 'WebSite',
            '@id': `${buildCanonicalUrl('/')}#website`,
            name: SITE_CONFIG.brandName,
            url: buildCanonicalUrl('/'),
            publisher: { '@id': `${buildCanonicalUrl('/')}#organization` },
            potentialAction: {
              '@type': 'SearchAction',
              target: `${buildCanonicalUrl('/dream-dictionary/')}?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          },
          {
            '@type': 'WebPage',
            name: 'Spiritual Meaning – Dreams, Angel Numbers & Numerology',
            url: buildCanonicalUrl('/'),
            primaryImageOfPage: buildAbsoluteImageUrl(OG_IMAGES.home.assetPath),
            isPartOf: { '@id': `${buildCanonicalUrl('/')}#website` },
            about: { '@id': `${buildCanonicalUrl('/')}#organization` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]}
      />

      {/* 1. HERO */}
      <section className="relative bg-[#111625] text-[#FAF7F2] celestial-grid-bg border-b border-[#D4B26A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4B26A] mb-5">
                Editorial Symbolism, Psychology &amp; Numerology
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal text-[#FAF7F2] leading-[1.06] tracking-tight max-w-2xl">
                Decode Your Dreams, Angel Numbers &amp; Divine Signs
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#D0D4DD] leading-relaxed max-w-xl">
                Research-informed guides and free browser-based calculators—blending symbolism with
                psychology, cultural history, and grounded reflection.
              </p>

              <form onSubmit={handleLookupSubmit} className="mt-8 max-w-xl" role="search">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#5E6C7A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <label htmlFor="hero-lookup" className="sr-only">
                      Enter an angel number or dream symbol
                    </label>
                    <input
                      id="hero-lookup"
                      type="text"
                      value={lookup}
                      onChange={(e) => setLookup(e.target.value)}
                      placeholder="Try 1111, 555, snakes, teeth, or moving house..."
                      className="w-full min-h-[50px] pl-11 pr-4 bg-[#FAF7F2] text-[#161B2E] placeholder:text-[#5E6C7A] border border-[#D4B26A]/45 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#D4B26A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[50px] px-6 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Decode
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B9BFC9]">
                  <span>Popular:</span>
                  {['1111', '444', '555', '999'].map((num) => (
                    <Link
                      key={num}
                      to={`/angel-numbers/${num}-meaning/`}
                      className="text-[#D4B26A] hover:text-[#FAF7F2] underline-offset-4 hover:underline tabular-nums"
                    >
                      {num}
                    </Link>
                  ))}
                  <span aria-hidden="true">·</span>
                  <Link to="/dream-dictionary/snakes-dream-meaning/" className="text-[#D4B26A] hover:text-[#FAF7F2] hover:underline underline-offset-4">
                    Snakes
                  </Link>
                  <Link to="/dream-dictionary/teeth-falling-out-dream-meaning/" className="text-[#D4B26A] hover:text-[#FAF7F2] hover:underline underline-offset-4">
                    Teeth
                  </Link>
                </div>
              </form>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/calculators/2027-personal-year-calculator/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#111625] text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>2027 Personal Year Calculator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={SITE_CONFIG.workbook.slug}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#D4B26A]/55 hover:border-[#D4B26A] text-[#FAF7F2] text-sm font-medium rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>Free 2027 Workbook</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full aspect-[4/3] sm:aspect-[3/4] lg:aspect-auto lg:h-full max-h-[540px] rounded-sm overflow-hidden border border-[#D4B26A]/35 bg-[#0D121F]">
                <img
                  src={withBase('src/assets/images/hero_celestial_arch_1798722153836.jpg')}
                  alt="Antique brass armillary sphere and carved alabaster moon resting on dark slate"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / CHANNEL BAR */}
      <section className="bg-[#F2ECE1] border-b border-[#DFD5C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-[#2A2F3D] text-center sm:text-left">
            Everything here is free—no paid store, no paywalls, no login required
          </p>
          <a
            href={SITE_CONFIG.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#161B2E] hover:text-[#8A651E] whitespace-nowrap shrink-0"
          >
            <span>YouTube {SITE_CONFIG.youtubeHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 2B. VISUAL LIBRARY DOORWAYS (CRO + Visual Rhythm) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              to: '/dream-dictionary/',
              kicker: `${DREAM_SYMBOLS.length} Illustrated Guides`,
              title: 'Dream Dictionary',
              caption: 'Animals, nature, places, and recurring human symbols with psychology & prompts.',
              image: OG_IMAGES.dreamDictionary,
            },
            {
              to: '/angel-numbers/',
              kicker: `${ANGEL_NUMBERS.length} Sequence Guides`,
              title: 'Angel Numbers Library',
              caption: 'Triple digits, master sequences, and mirror hours with grounded context.',
              image: OG_IMAGES.angelNumbers,
            },
            {
              to: '/calculators/',
              kicker: `${CALCULATORS.length} Free Tools`,
              title: 'Numerology Calculators',
              caption: '2027 Personal Year, Life Path, Angel Decoder, Name & Compatibility.',
              image: OG_IMAGES.calculators,
            },
          ].map((hub) => (
            <Link
              key={hub.to}
              to={hub.to}
              className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] rounded-sm overflow-hidden flex flex-col transition-colors"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#111625]">
                <img
                  src={withBase(hub.image.assetPath)}
                  alt={hub.image.alt}
                  width={hub.image.width}
                  height={hub.image.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8A651E] tabular-nums">
                    {hub.kicker}
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-medium text-[#161B2E] group-hover:text-[#8A651E] transition-colors">
                    {hub.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5E6C7A] leading-relaxed">{hub.caption}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161B2E] group-hover:text-[#8A651E]">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FOUR FREE CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-10 border-b border-[#DFD5C3]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2.5">
              Interactive Utility
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#161B2E]">
              Four Free Numerology &amp; Sign Tools
            </h2>
          </div>
          <Link to="/calculators/" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161B2E] hover:text-[#8A651E] whitespace-nowrap">
            <span>View Calculators Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CALCULATORS.map((calc) => {
            const Icon = TOOL_ICONS[calc.id];
            return (
              <Link
                key={calc.slug}
                to={calc.path}
                className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] hover:bg-[#F2ECE1]/60 rounded-sm p-6 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#8A651E] mb-5" strokeWidth={1.5} />
                  <h3 className="font-editorial text-2xl font-medium text-[#161B2E] leading-snug">
                    {calc.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E6C7A]">{calc.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161B2E] group-hover:text-[#8A651E]">
                  <span>Open Tool</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. ANGEL NUMBERS + DREAM DICTIONARY EDITORIAL HUBS */}
      <section className="bg-[#F2ECE1] parchment-grain border-y border-[#DFD5C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22 space-y-16">
          {/* Angel Numbers Preview */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DFD5C3]">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2">
                  Research-Informed Guides
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#161B2E]">
                  Core Angel Number Meanings
                </h2>
              </div>
              <Link to="/angel-numbers/" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161B2E] hover:text-[#8A651E]">
                <span>Browse All {ANGEL_NUMBERS.length} Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {flagshipAngels.map((a) => (
                <Link
                  key={a.slug}
                  to={`/angel-numbers/${a.slug}/`}
                  className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] rounded-sm p-6 transition-colors"
                >
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-editorial text-3xl text-[#161B2E] tabular-nums">{a.number}</span>
                    <span className="text-xs text-[#8A651E]">{a.keywords[0]}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-medium text-[#161B2E]">{a.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5E6C7A] line-clamp-2">{a.quickAnswer}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Dream Dictionary Preview */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#DFD5C3]">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2">
                  Psychology &amp; Cultural History
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#161B2E]">
                  Explore the Dream Dictionary
                </h2>
              </div>
              <Link to="/dream-dictionary/" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#161B2E] hover:text-[#8A651E]">
                <span>Browse All {DREAM_SYMBOLS.length} Symbols</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {flagshipDreams.map((d) => (
                <Link
                  key={d.slug}
                  to={`/dream-dictionary/${d.slug}/`}
                  className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] rounded-sm p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <DreamSymbolMedallion slug={d.slug} size="md" />
                      <p className="text-[11px] text-[#5E6C7A] pt-1">{d.category}</p>
                    </div>
                    <h3 className="font-editorial text-2xl font-medium text-[#161B2E] group-hover:text-[#8A651E] transition-colors">
                      {d.symbol} Dream Meaning
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E6C7A]">{d.shortMeaning}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A651E]">
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SINGLE FREE CENTERPIECE WORKBOOK BANNER */}
      <WorkbookBanner onOpenPrivacy={onOpenPrivacy} />

      {/* 6. SHARE SPIRITUAL MEANING */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <SocialShareBar
          title="Spiritual Meaning – Dreams, Angel Numbers & Numerology"
          description="Free numerology calculators, 50 angel number guides, 50 dream symbols, and the Free 2027 Personal Year Workbook."
          path="/"
          imageAssetPath={OG_IMAGES.home.assetPath}
          label="Share Spiritual Meaning"
          onNotify={onNotify}
        />
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2.5">
            Common Questions
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#161B2E]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-[#DFD5C3] border-y border-[#DFD5C3]">
          {FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <h3 className="font-editorial text-xl sm:text-2xl font-medium text-[#161B2E] group-hover:text-[#8A651E] transition-colors">
                    {faq.question}
                  </h3>
                  <ChevronDown className={`w-5 h-5 text-[#8A651E] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <p className="pb-6 text-sm sm:text-base leading-relaxed text-[#2A2F3D] max-w-prose">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
