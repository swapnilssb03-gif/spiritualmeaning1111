import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ChevronDown,
  Calculator,
  AlertCircle,
  Waves,
  Compass,
  Sun,
} from 'lucide-react';
import {
  DREAM_SYMBOLS,
  DREAM_CATEGORIES,
  getDreamBySlug,
  type DreamCategory,
} from '../data/dreamSymbols';
import { getAngelBySlug } from '../data/angelNumbers';
import { getCalculatorBySlug } from '../data/calculators';
import { SITE_CONFIG, withBase } from '../config/site';
import { OG_IMAGES } from '../config/ogMeta';
import {
  SeoHead,
  buildCanonicalUrl,
  buildAbsoluteImageUrl,
  buildOrganizationLogoSchema,
} from './SeoHead';
import { Breadcrumbs } from './Breadcrumbs';
import { SocialShareBar } from './SocialShareBar';
import { DreamSymbolMedallion, DreamCategoryIcon } from './DreamSymbolIcon';

interface DreamDictionaryViewProps {
  onNotify?: (message: string) => void;
}

export function DreamDictionaryView({ onNotify }: DreamDictionaryViewProps) {
  const { slug } = useParams<{ slug?: string }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<DreamCategory | 'All'>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeDream = slug ? getDreamBySlug(slug) : undefined;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: DREAM_SYMBOLS.length };
    for (const entry of DREAM_SYMBOLS) {
      counts[entry.category] = (counts[entry.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DREAM_SYMBOLS.filter((entry) => {
      const matchCat = category === 'All' || entry.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        entry.symbol.toLowerCase().includes(q) ||
        entry.shortMeaning.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.quickSummary.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (activeDream) {
    const relatedDreams = activeDream.relatedDreamSlugs
      .map((s) => getDreamBySlug(s))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const relatedAngels = activeDream.relatedAngelSlugs
      .map((s) => getAngelBySlug(s))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const relatedCalc = getCalculatorBySlug(activeDream.relatedCalculatorSlug);

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <SeoHead
          title={activeDream.metaTitle}
          description={activeDream.metaDescription}
          path={`/dream-dictionary/${activeDream.slug}/`}
          ogType="article"
          ogImage={OG_IMAGES.dreamDictionary}
          ogImageAlt={`${activeDream.symbol} Dream Meaning — Psychology & Symbolism`}
          publishedTime={SITE_CONFIG.defaultPublishedDate}
          modifiedTime={activeDream.lastReviewed}
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: 'Dream Dictionary', path: '/dream-dictionary/' },
            { name: `${activeDream.symbol} Dream Meaning`, path: `/dream-dictionary/${activeDream.slug}/` },
          ]}
          schemas={[
            {
              '@type': 'Article',
              headline: `${activeDream.symbol} Dream Meaning: Psychology, Symbolism & Scenarios`,
              description: activeDream.metaDescription,
              image: buildAbsoluteImageUrl(OG_IMAGES.dreamDictionary.assetPath),
              datePublished: SITE_CONFIG.defaultPublishedDate,
              dateModified: activeDream.lastReviewed,
              articleSection: activeDream.category,
              inLanguage: 'en',
              author: {
                '@type': 'Organization',
                name: SITE_CONFIG.brandName,
                url: buildCanonicalUrl('/about/'),
              },
              publisher: {
                '@type': 'Organization',
                name: SITE_CONFIG.brandName,
                logo: buildOrganizationLogoSchema(),
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': buildCanonicalUrl(`/dream-dictionary/${activeDream.slug}/`),
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: activeDream.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]}
        />

        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Dream Dictionary', to: '/dream-dictionary/' },
            { label: `${activeDream.symbol} Dream Meaning` },
          ]}
        />

        <header className="pb-8 border-b border-[#DFD5C3]">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
            <DreamSymbolMedallion slug={activeDream.slug} size="lg" className="shadow-xs" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-2.5">
                Dream Dictionary · {activeDream.category}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161B2E] leading-[1.08]">
                {activeDream.symbol} Dream Meaning
              </h1>
              <p className="mt-3.5 font-editorial text-xl italic text-[#5E6C7A]">
                {activeDream.shortMeaning}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E6C7A]">
                <span>Last reviewed: {activeDream.lastReviewed}</span>
                <span aria-hidden="true">·</span>
                <Link to="/about/" className="text-[#8A651E] underline underline-offset-4 hover:text-[#161B2E]">
                  Editorial methodology
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <SocialShareBar
              title={`${activeDream.symbol} Dream Meaning`}
              description={activeDream.shortMeaning}
              path={`/dream-dictionary/${activeDream.slug}/`}
              imageAssetPath={OG_IMAGES.dreamDictionary.assetPath}
              label="Share guide"
              compact
              onNotify={onNotify}
            />
          </div>

          <nav
            aria-label="Article sections"
            className="mt-6 pt-4 border-t border-[#DFD5C3]/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5E6C7A]"
          >
            <span className="font-semibold text-[#161B2E] whitespace-nowrap">Jump to:</span>
            {[
              { href: '#dream-meaning', label: 'Quick Answer' },
              { href: '#dream-glance', label: 'At a Glance' },
              { href: '#dream-psychology', label: 'Psychology' },
              { href: '#dream-emotions', label: 'Emotions' },
              { href: '#dream-scenarios', label: 'Scenarios' },
              { href: '#dream-faqs', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#8A651E] underline-offset-4 hover:underline whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* 1. Direct Answer Box (AEO Snippet Target) */}
        <section id="dream-meaning" className="scroll-mt-24 mt-8 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
          <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-2">
            What Does Dreaming About {activeDream.symbol} Mean?
          </h2>
          <p className="text-base leading-relaxed text-[#161B2E]">{activeDream.quickSummary}</p>
        </section>

        {/* 2. At-a-Glance Entity Table (GEO Extraction Target) */}
        <section id="dream-glance" className="scroll-mt-24 mt-8" aria-labelledby="dream-entity-heading">
          <h2 id="dream-entity-heading" className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-3">
            {activeDream.symbol} Dream At a Glance
          </h2>
          <div className="overflow-x-auto border border-[#DFD5C3] rounded-sm bg-[#FAF7F2]">
            <table className="w-full text-left text-sm border-collapse">
              <tbody className="divide-y divide-[#DFD5C3]">
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60 w-44 sm:w-52">
                    Core Theme
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{activeDream.atAGlance.coreTheme}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Root / Archetype
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{activeDream.atAGlance.rootArchetype}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Emotional Signal
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{activeDream.atAGlance.emotionalSignal}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Related Angel Number
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D] tabular-nums">{activeDream.atAGlance.relatedNumber}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Best Action Step
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{activeDream.atAGlance.bestActionStep}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Key Takeaways */}
        <section className="mt-8 border border-[#DFD5C3] rounded-sm p-6 bg-[#FAF7F2]">
          <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-3">
            Key Takeaways
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed text-[#2A2F3D] list-disc pl-5 marker:text-[#B88E3A]">
            {activeDream.keyTakeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <div className="mt-12 space-y-12 max-w-prose">
          {/* 4. Psychological & Scientific Perspective */}
          <section id="dream-psychology" className="scroll-mt-24 space-y-3">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              What Do Psychology &amp; Sleep Science Say About {activeDream.symbol} Dreams?
            </h2>
            <p className="drop-cap text-base leading-[1.82] text-[#2A2F3D]">
              {activeDream.psychologicalPerspective}
            </p>
            <p className="text-sm text-[#5E6C7A]">
              Explore how dreams overlap with personal timing in our{' '}
              <Link to="/calculators/2027-personal-year-calculator/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
                2027 Personal Year Calculator
              </Link>{' '}
              or read our{' '}
              <Link to="/about/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
                editorial standards
              </Link>.
            </p>
          </section>

          {/* 5. Cultural & Historical Symbolism */}
          <section className="space-y-3 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              How Do Cultures &amp; History Interpret {activeDream.symbol}?
            </h2>
            <p className="text-base leading-[1.8] text-[#2A2F3D]">
              {activeDream.culturalSymbolism}
            </p>
          </section>

          {/* 6. Emotion & Context Matrix */}
          <section id="dream-emotions" className="scroll-mt-24 space-y-5 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              How Does Emotion Shift the Meaning of {activeDream.symbol} Dreams?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(
                [
                  { label: 'If you felt fear or tension', text: activeDream.emotionMatrix.fear, Icon: AlertCircle },
                  { label: 'If you felt calm or steady', text: activeDream.emotionMatrix.calm, Icon: Waves },
                  { label: 'If you felt curiosity', text: activeDream.emotionMatrix.curiosity, Icon: Compass },
                  { label: 'If you felt relief', text: activeDream.emotionMatrix.relief, Icon: Sun },
                ] as const
              ).map(({ label, text, Icon }) => (
                <div key={label} className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="w-4 h-4 text-[#8A651E] shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <h3 className="font-editorial text-xl text-[#161B2E] leading-tight">{label}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2A2F3D]">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Specific Scenario Variations */}
          <section id="dream-scenarios" className="scroll-mt-24 space-y-4 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              5 Common {activeDream.symbol} Dream Scenarios
            </h2>
            <div className="divide-y divide-[#DFD5C3]">
              {activeDream.variations.map((v) => (
                <div key={v.title} className="py-4">
                  <h3 className="font-editorial text-xl font-medium text-[#161B2E]">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#2A2F3D]">{v.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Morning Reflection & Action Protocol */}
          <section className="bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl text-[#161B2E]">
              Morning Reflection &amp; Action Protocol
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#2A2F3D]">
              {activeDream.reflectionPrompts.map((prompt, i) => (
                <li key={prompt} className="flex gap-2.5">
                  <span className="font-editorial text-lg text-[#8A651E] tabular-nums shrink-0">{i + 1}.</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
            <p className="pt-3 border-t border-[#DFD5C3] text-sm text-[#161B2E]">
              <strong>One grounded step:</strong> {activeDream.nextStep}
            </p>
          </section>

          {/* 9. Unique FAQs */}
          <section id="dream-faqs" className="scroll-mt-24 pt-4">
            <h2 className="font-editorial text-3xl text-[#161B2E] mb-5">
              Frequently Asked Questions About {activeDream.symbol} Dreams
            </h2>
            <div className="divide-y divide-[#DFD5C3] border-y border-[#DFD5C3]">
              {activeDream.faqs.map((faq, idx) => {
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
          </section>
        </div>

        {/* Free 2027 Workbook Callout */}
        <div className="mt-14 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs text-[#8A651E] tracking-[0.16em] uppercase mb-2">Free 35-Page PDF</p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#161B2E] leading-snug">{SITE_CONFIG.workbook.title}</h3>
            <p className="mt-2 text-sm text-[#5E6C7A]">
              Log recurring dreams beside angel numbers across all four quarters of 2027.
            </p>
          </div>
          <Link
            to={SITE_CONFIG.workbook.slug}
            className="inline-flex items-center gap-1.5 px-5 py-3 bg-[#161B2E] hover:bg-[#232B45] text-[#FAF7F2] text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Download Free 2027 Workbook</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Continue Exploring */}
        <section className="mt-14 pt-10 border-t border-[#DFD5C3]">
          <h2 className="font-editorial text-3xl text-[#161B2E] mb-6">Continue Exploring</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Related Dream Symbols</p>
              <ul className="space-y-3">
                {relatedDreams.map((d) => (
                  <li key={d.slug}>
                    <Link to={`/dream-dictionary/${d.slug}/`} className="group inline-flex items-center gap-2.5 text-[#161B2E] hover:text-[#8A651E] font-medium transition-colors">
                      <DreamSymbolMedallion slug={d.slug} size="sm" />
                      <span>{d.symbol} Dream Meaning</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Cross-Hub Angel Numbers</p>
              <ul className="space-y-2.5">
                {relatedAngels.map((a) => (
                  <li key={a.slug}>
                    <Link to={`/angel-numbers/${a.slug}/`} className="inline-flex items-center gap-1.5 text-[#161B2E] hover:text-[#8A651E] font-medium">
                      <span className="tabular-nums">Angel Number {a.number}: {a.theme}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Interactive Tool</p>
              {relatedCalc && (
                <Link to={relatedCalc.path} className="inline-flex items-start gap-2 text-[#161B2E] hover:text-[#8A651E] font-medium">
                  <Calculator className="w-4 h-4 shrink-0 mt-0.5 text-[#8A651E]" />
                  <span>{relatedCalc.title}</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      </article>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SeoHead
        title="Dream Dictionary – 50 Research-Informed Guides | Spiritual Meaning"
        description="Search 50 in-depth, AEO-structured dream symbol guides blending REM sleep psychology, cultural history, emotional contexts, scenario variations, and morning prompts."
        path="/dream-dictionary/"
        ogImage={OG_IMAGES.dreamDictionary}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Dream Dictionary', path: '/dream-dictionary/' },
        ]}
        schemas={[
          {
            '@type': 'CollectionPage',
            name: 'Dream Dictionary – 50 Research-Informed Guides',
            description:
              'Search 50 in-depth, AEO-structured dream symbol guides blending REM sleep psychology, cultural history, emotional contexts, scenario variations, and morning prompts.',
            url: buildCanonicalUrl('/dream-dictionary/'),
            primaryImageOfPage: buildAbsoluteImageUrl(OG_IMAGES.dreamDictionary.assetPath),
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: DREAM_SYMBOLS.length,
              itemListElement: DREAM_SYMBOLS.map((entry, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${entry.symbol} Dream Meaning`,
                url: buildCanonicalUrl(`/dream-dictionary/${entry.slug}/`),
              })),
            },
          },
        ]}
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Dream Dictionary' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#DFD5C3]">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
            Editorial Archive · {DREAM_SYMBOLS.length} Symbol Guides
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E] leading-[1.08]">
            Dream Dictionary
          </h1>
          <p className="mt-4 text-base text-[#5E6C7A] leading-relaxed max-w-2xl">
            Thoughtful guides grounded in emotional memory, Jungian symbolism, and cross-cultural
            history—designed for clarity instead of rigid superstition.
          </p>
          <div className="mt-6">
            <SocialShareBar
              title="Dream Dictionary – 50 Research-Informed Guides | Spiritual Meaning"
              description="Explore 50 dream symbol interpretations blending sleep psychology, cultural history, and morning reflection prompts."
              path="/dream-dictionary/"
              imageAssetPath={OG_IMAGES.dreamDictionary.assetPath}
              label="Share dictionary"
              compact
              onNotify={onNotify}
            />
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#DFD5C3] bg-[#F2ECE1]">
            <img
              src={withBase(OG_IMAGES.dreamDictionary.assetPath)}
              alt={OG_IMAGES.dreamDictionary.alt}
              width={OG_IMAGES.dreamDictionary.width}
              height={OG_IMAGES.dreamDictionary.height}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2 font-editorial text-xs italic text-[#5E6C7A]">
            Illustrated archive of animals, nature, places, and recurring human motifs.
          </figcaption>
        </figure>
      </div>

      <div className="mt-8 space-y-5">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#5E6C7A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="dream-search" className="sr-only">Search dream symbols</label>
          <input
            id="dream-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search snakes, teeth, flying, dogs, missed flight, water..."
            className="w-full min-h-[48px] pl-11 pr-4 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm text-[#161B2E] placeholder:text-[#5E6C7A] focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['All', ...DREAM_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#161B2E] border-[#161B2E] text-[#FAF7F2]'
                    : 'bg-[#FAF7F2] border-[#DFD5C3] text-[#2A2F3D] hover:border-[#8A651E]'
                }`}
              >
                <DreamCategoryIcon
                  category={cat}
                  className={`w-4 h-4 shrink-0 ${active ? 'text-[#D4B26A]' : 'text-[#8A651E]'}`}
                />
                <span>{cat}</span>
                <span className={`tabular-nums ${active ? 'text-[#D4B26A]' : 'text-[#5E6C7A]'}`}>
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-xs text-[#5E6C7A] tabular-nums">
        Showing {filtered.length} of {DREAM_SYMBOLS.length} in-depth guides
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 p-12 text-center bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm">
          <p className="font-editorial text-2xl text-[#161B2E]">No symbols matched &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold bg-[#161B2E] text-[#FAF7F2] rounded-sm cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((entry) => (
            <Link
              key={entry.slug}
              to={`/dream-dictionary/${entry.slug}/`}
              className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] hover:bg-[#F2ECE1]/60 rounded-sm p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <DreamSymbolMedallion slug={entry.slug} size="md" />
                  <p className="text-[11px] text-[#5E6C7A] text-right leading-snug pt-1">
                    {entry.category}
                  </p>
                </div>
                <h2 className="font-editorial text-3xl font-medium text-[#161B2E] leading-tight group-hover:text-[#8A651E] transition-colors">
                  {entry.symbol}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2A2F3D]">{entry.shortMeaning}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A651E]">
                <span>Read {entry.symbol} guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
