import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, Calculator, Search } from 'lucide-react';
import {
  ANGEL_NUMBERS,
  ANGEL_CATEGORIES,
  getAngelBySlug,
  type AngelCategory,
} from '../data/angelNumbers';
import { getDreamBySlug } from '../data/dreamSymbols';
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
import { DreamSymbolMedallion } from './DreamSymbolIcon';

interface AngelNumbersViewProps {
  onNotify?: (message: string) => void;
}

export function AngelNumbersView({ onNotify }: AngelNumbersViewProps) {
  const { slug } = useParams<{ slug?: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AngelCategory | 'All'>('All');

  const entry = slug ? getAngelBySlug(slug) : undefined;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ANGEL_NUMBERS.length };
    for (const a of ANGEL_NUMBERS) {
      counts[a.category] = (counts[a.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANGEL_NUMBERS.filter((a) => {
      const matchCat = category === 'All' || a.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        a.number.includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.theme.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q)) ||
        a.quickAnswer.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  if (entry) {
    const relatedAngels = entry.relatedAngelSlugs
      .map((s) => getAngelBySlug(s))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const relatedDreams = entry.relatedDreamSlugs
      .map((s) => getDreamBySlug(s))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const relatedCalc = getCalculatorBySlug(entry.relatedCalculatorSlug);

    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <SeoHead
          title={entry.metaTitle}
          description={entry.metaDescription}
          path={`/angel-numbers/${entry.slug}/`}
          ogType="article"
          ogImage={OG_IMAGES.angelNumbers}
          ogImageAlt={`Angel Number ${entry.number} Meaning — ${entry.title}`}
          publishedTime={SITE_CONFIG.defaultPublishedDate}
          modifiedTime={entry.lastReviewed}
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: 'Angel Numbers', path: '/angel-numbers/' },
            { name: `${entry.number} Meaning`, path: `/angel-numbers/${entry.slug}/` },
          ]}
          schemas={[
            {
              '@type': 'Article',
              headline: `Angel Number ${entry.number} Meaning: ${entry.title}`,
              description: entry.metaDescription,
              image: buildAbsoluteImageUrl(OG_IMAGES.angelNumbers.assetPath),
              datePublished: SITE_CONFIG.defaultPublishedDate,
              dateModified: entry.lastReviewed,
              articleSection: entry.category,
              keywords: entry.keywords.join(', '),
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
                '@id': buildCanonicalUrl(`/angel-numbers/${entry.slug}/`),
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: entry.faqs.map((faq) => ({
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
            { label: 'Angel Numbers', to: '/angel-numbers/' },
            { label: `${entry.number} Meaning` },
          ]}
        />

        <header className="pb-8 border-b border-[#DFD5C3]">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
            {entry.category} · {entry.theme}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161B2E] leading-[1.06] tabular-nums">
            Angel Number {entry.number}: {entry.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E6C7A]">
            <span>{entry.keywords.join(' · ')}</span>
            <span aria-hidden="true">·</span>
            <span>Last reviewed: {entry.lastReviewed}</span>
            <span aria-hidden="true">·</span>
            <Link to="/about/" className="text-[#8A651E] underline underline-offset-4 hover:text-[#161B2E]">
              Editorial methodology
            </Link>
          </div>
          <div className="mt-5">
            <SocialShareBar
              title={`Angel Number ${entry.number}: ${entry.title}`}
              description={entry.quickAnswer}
              path={`/angel-numbers/${entry.slug}/`}
              imageAssetPath={OG_IMAGES.angelNumbers.assetPath}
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
              { href: '#angel-meaning', label: 'Quick Answer' },
              { href: '#angel-glance', label: 'At a Glance' },
              { href: '#angel-roots', label: 'Roots' },
              { href: '#angel-life', label: 'Real Life' },
              { href: '#angel-scenarios', label: 'Scenarios' },
              { href: '#angel-myths', label: 'Myths' },
              { href: '#angel-faqs', label: 'FAQs' },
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
        <section id="angel-meaning" className="scroll-mt-24 mt-8 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
          <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-2">
            What Does Angel Number {entry.number} Mean Spiritually?
          </h2>
          <p className="text-base leading-relaxed text-[#161B2E]">{entry.quickAnswer}</p>
          <p className="mt-3 text-xs text-[#5E6C7A] tabular-nums">
            Digit reduction: <strong className="text-[#161B2E]">{entry.digitReduction}</strong>
          </p>
        </section>

        {/* 2. At-a-Glance Entity Table (GEO Extraction Target) */}
        <section id="angel-glance" className="scroll-mt-24 mt-8" aria-labelledby="angel-entity-heading">
          <h2 id="angel-entity-heading" className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8A651E] mb-3">
            Angel Number {entry.number} At a Glance
          </h2>
          <div className="overflow-x-auto border border-[#DFD5C3] rounded-sm bg-[#FAF7F2]">
            <table className="w-full text-left text-sm border-collapse">
              <tbody className="divide-y divide-[#DFD5C3]">
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60 w-44 sm:w-52">
                    Core Theme
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{entry.atAGlance.coreTheme}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Root / Archetype
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D] tabular-nums">{entry.atAGlance.rootArchetype}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Emotional Signal
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{entry.atAGlance.emotionalSignal}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Related Dream Symbol
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{entry.atAGlance.relatedCounterpart}</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-semibold text-[#161B2E] bg-[#F2ECE1]/60">
                    Best Action Step
                  </th>
                  <td className="py-3 px-4 text-[#2A2F3D]">{entry.atAGlance.bestActionStep}</td>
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
            {entry.keyTakeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <div className="mt-12 space-y-12 max-w-prose">
          {/* 4. Historical & Psychological Roots */}
          <section id="angel-roots" className="scroll-mt-24 space-y-4">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              What Are the Historical &amp; Psychological Roots of {entry.number}?
            </h2>
            <p className="drop-cap text-base leading-[1.82] text-[#2A2F3D]">{entry.historicalRoots}</p>
            <p className="text-base leading-[1.8] text-[#2A2F3D]">{entry.psychologyNote}</p>
            <p className="text-sm text-[#5E6C7A]">
              Track dated sightings privately inside our{' '}
              <Link
                to="/calculators/angel-number-decoder/"
                state={{ prefillAngel: entry.number }}
                className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]"
              >
                Angel Number Decoder &amp; Personal Sign Logger
              </Link>{' '}
              or read our{' '}
              <Link to="/about/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
                research and reflection methodology
              </Link>.
            </p>
          </section>

          {/* 5. Nuanced Life Interpretations */}
          <section id="angel-life" className="scroll-mt-24 space-y-6 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              How Does {entry.number} Apply Across Real Life?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <h3 className="font-editorial text-2xl text-[#161B2E] mb-1.5">Love &amp; Relationships</h3>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{entry.lifeInterpretations.love}</p>
              </div>
              <div>
                <h3 className="font-editorial text-2xl text-[#161B2E] mb-1.5">Career &amp; Finances</h3>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{entry.lifeInterpretations.career}</p>
              </div>
              <div>
                <h3 className="font-editorial text-2xl text-[#161B2E] mb-1.5">Inner Growth</h3>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{entry.lifeInterpretations.innerGrowth}</p>
              </div>
              <div>
                <h3 className="font-editorial text-2xl text-[#161B2E] mb-1.5">When You&apos;re Feeling Stuck</h3>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{entry.lifeInterpretations.feelingStuck}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-[#DFD5C3]/70">
              <h3 className="font-editorial text-2xl text-[#161B2E] mb-1.5">
                Seeing {entry.number} Repeatedly vs. Once
              </h3>
              <p className="text-sm leading-relaxed text-[#2A2F3D]">{entry.lifeInterpretations.repeatedlyVsOnce}</p>
            </div>
          </section>

          {/* 6. Real-World Scenarios */}
          <section id="angel-scenarios" className="scroll-mt-24 space-y-5 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              Where Might You Encounter {entry.number}—and Why Context Matters
            </h2>
            <div className="divide-y divide-[#DFD5C3]">
              {entry.scenarios.map((sc) => (
                <div key={sc.context} className="py-4">
                  <h3 className="font-editorial text-xl font-medium text-[#161B2E]">{sc.context}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#2A2F3D]">{sc.interpretation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Myths vs Grounded Truths */}
          <section id="angel-myths" className="scroll-mt-24 space-y-5 pt-8 border-t border-[#DFD5C3]">
            <h2 className="font-editorial text-3xl text-[#161B2E]">
              Common Misconceptions vs. Grounded Truth
            </h2>
            <div className="space-y-4">
              {entry.mythsVsTruths.map((pair) => (
                <div key={pair.myth} className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-5 space-y-2">
                  <p className="text-sm text-[#5E6C7A]">
                    <strong className="text-[#9A3412]">Myth:</strong> {pair.myth}
                  </p>
                  <p className="text-sm text-[#161B2E]">
                    <strong className="text-[#8A651E]">Grounded truth:</strong> {pair.truth}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Practical Reflection & Action Protocol */}
          <section className="bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl text-[#161B2E]">
              Practical Reflection &amp; Action Protocol
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#2A2F3D]">
              {entry.reflectionPrompts.map((prompt, i) => (
                <li key={prompt} className="flex gap-2.5">
                  <span className="font-editorial text-lg text-[#8A651E] tabular-nums shrink-0">{i + 1}.</span>
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
            <p className="pt-3 border-t border-[#DFD5C3] text-sm text-[#161B2E]">
              <strong>One grounded action:</strong> {entry.actionStep}
            </p>
          </section>

          {/* 9. Unique FAQs */}
          <section id="angel-faqs" className="scroll-mt-24 pt-4">
            <h2 className="font-editorial text-3xl text-[#161B2E] mb-5">
              Frequently Asked Questions About {entry.number}
            </h2>
            <div className="divide-y divide-[#DFD5C3] border-y border-[#DFD5C3]">
              {entry.faqs.map((faq, idx) => {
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
              See how recurring sequences like {entry.number} intersect with your 2027 Personal Year cycle.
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

        {/* Continue Exploring Hub-and-Spoke Module */}
        <section className="mt-14 pt-10 border-t border-[#DFD5C3]">
          <h2 className="font-editorial text-3xl text-[#161B2E] mb-6">Continue Exploring</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Related Angel Numbers</p>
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
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Cross-Hub Dream Symbols</p>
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
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-3">Interactive Tool</p>
              {relatedCalc && (
                <Link
                  to={relatedCalc.path}
                  state={{ prefillAngel: entry.number }}
                  className="inline-flex items-start gap-2 text-[#161B2E] hover:text-[#8A651E] font-medium"
                >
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
        title="50 Angel Numbers Library (000–9999) | Spiritual Meaning"
        description="Explore 50 research-informed, AEO-structured angel number guides covering triple digits, quadruple master numbers, mirror clock hours, and compound codes."
        path="/angel-numbers/"
        ogImage={OG_IMAGES.angelNumbers}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Angel Numbers', path: '/angel-numbers/' },
        ]}
        schemas={[
          {
            '@type': 'CollectionPage',
            name: '50 Angel Numbers Library (000–9999)',
            description:
              'Explore 50 research-informed, AEO-structured angel number guides covering triple digits, quadruple master numbers, mirror clock hours, and compound codes.',
            url: buildCanonicalUrl('/angel-numbers/'),
            primaryImageOfPage: buildAbsoluteImageUrl(OG_IMAGES.angelNumbers.assetPath),
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: ANGEL_NUMBERS.length,
              itemListElement: ANGEL_NUMBERS.map((a, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `Angel Number ${a.number}: ${a.title}`,
                url: buildCanonicalUrl(`/angel-numbers/${a.slug}/`),
              })),
            },
          },
        ]}
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Angel Numbers' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#DFD5C3]">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
            Editorial Index · {ANGEL_NUMBERS.length} Deep Guides
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E] leading-[1.08]">
            Angel Numbers Library
          </h1>
          <p className="mt-4 text-base text-[#5E6C7A] leading-relaxed max-w-2xl">
            Substantive guides blending classical digit reduction, attention psychology,
            real-world scenarios, and reflection protocols—never shallow one-line claims.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/calculators/angel-number-decoder/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#161B2E] text-[#FAF7F2] hover:bg-[#232B45] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <Calculator className="w-4 h-4" />
              <span>Decode Custom Number</span>
            </Link>
          </div>
          <div className="mt-5">
            <SocialShareBar
              title="50 Angel Numbers Library (000–9999) | Spiritual Meaning"
              description="Browse 50 research-informed guides for repeating numbers, mirror clock hours, and master sequences."
              path="/angel-numbers/"
              imageAssetPath={OG_IMAGES.angelNumbers.assetPath}
              label="Share library"
              compact
              onNotify={onNotify}
            />
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#DFD5C3] bg-[#F2ECE1]">
            <img
              src={withBase(OG_IMAGES.angelNumbers.assetPath)}
              alt={OG_IMAGES.angelNumbers.alt}
              width={OG_IMAGES.angelNumbers.width}
              height={OG_IMAGES.angelNumbers.height}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2 font-editorial text-xs italic text-[#5E6C7A]">
            Triple digits, master sequences, mirror clock hours, and compound codes.
          </figcaption>
        </figure>
      </div>

      <div className="mt-8 space-y-5">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#5E6C7A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="angel-search" className="sr-only">Search angel numbers</label>
          <input
            id="angel-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 1111, 222, 1234, patience, change, mirror..."
            className="w-full min-h-[48px] pl-11 pr-4 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm text-[#161B2E] placeholder:text-[#5E6C7A] focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['All', ...ANGEL_CATEGORIES] as const).map((cat) => {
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
        Showing {filtered.length} of {ANGEL_NUMBERS.length} in-depth guides
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 p-12 text-center bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm">
          <p className="font-editorial text-2xl text-[#161B2E]">No angel numbers matched &ldquo;{query}&rdquo;</p>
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
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((a) => (
            <Link
              key={a.slug}
              to={`/angel-numbers/${a.slug}/`}
              className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] hover:bg-[#F2ECE1]/70 rounded-sm p-6 flex flex-col justify-between gap-5 transition-colors"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#DFD5C3]/80">
                  <span className="font-editorial text-4xl font-medium text-[#161B2E] tabular-nums">{a.number}</span>
                  <span className="text-[11px] text-[#8A651E]">{a.keywords[0]}</span>
                </div>
                <h2 className="mt-4 font-editorial text-2xl text-[#161B2E] leading-snug">{a.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5E6C7A] line-clamp-3">{a.quickAnswer}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161B2E] group-hover:text-[#8A651E]">
                <span>Read {a.number} guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
