import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, withBase } from '../config/site';
import { OG_IMAGES } from '../config/ogMeta';
import { OFFICIAL_LOGO_SRC } from './BrandMark';
import { SeoHead, buildCanonicalUrl, buildOrganizationSchema, buildAbsoluteImageUrl } from './SeoHead';
import { Breadcrumbs } from './Breadcrumbs';
import { SocialShareBar } from './SocialShareBar';

const METHODOLOGY = [
  {
    index: '01.',
    title: 'Psychology Alongside Symbolism',
    body: 'Every dream guide references established concepts—REM emotional consolidation, threat-simulation theory, and Jungian archetypes—rather than fear-based fortune telling.',
  },
  {
    index: '02.',
    title: 'Honest Pattern Context',
    body: 'Our angel number guides explain digit reduction and Pythagorean roots beside cognitive frameworks like apophenia, the frequency illusion, and synchronicity.',
  },
  {
    index: '03.',
    title: 'Zero Paywalls or Fear Marketing',
    body: 'Every calculator, guide, and our 2027 Personal Year Workbook are free. No fake urgency, no alarmist omens, and zero fabricated statistics.',
  },
];

interface AboutViewProps {
  onNotify?: (message: string) => void;
  onOpenAffiliate?: () => void;
  onOpenPrivacy?: () => void;
  onOpenConsent?: () => void;
}

export function AboutView({
  onNotify,
  onOpenAffiliate,
  onOpenPrivacy,
  onOpenConsent,
}: AboutViewProps) {
  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SeoHead
        title="About & Editorial Methodology | Spiritual Meaning"
        description="Learn how Spiritual Meaning blends psychology, historical context, and grounded symbolism across dreams, angel numbers, and free numerology tools."
        path="/about/"
        ogImage={OG_IMAGES.about}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ]}
        schemas={[
          {
            '@type': 'AboutPage',
            name: 'About & Editorial Methodology | Spiritual Meaning',
            description:
              'Learn how Spiritual Meaning blends psychology, historical context, and grounded symbolism across dreams, angel numbers, and free numerology tools.',
            url: buildCanonicalUrl('/about/'),
            primaryImageOfPage: buildAbsoluteImageUrl(OG_IMAGES.about.assetPath),
            mainEntity: { '@id': `${buildCanonicalUrl('/')}#organization` },
          },
          buildOrganizationSchema(),
        ]}
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <header className="max-w-3xl pb-10 border-b border-[#DFD5C3]">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
          Editorial Methodology &amp; Mission
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#161B2E] leading-[1.08]">
          Where Psychology, History &amp; Symbolism Meet Quiet Reflection
        </h1>
        <p className="mt-5 font-editorial text-xl sm:text-2xl italic text-[#5E6C7A] leading-relaxed">
          “{SITE_CONFIG.tagline}”
        </p>
      </header>

      <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#DFD5C3] bg-[#F2ECE1]">
        <img
          src={withBase('src/assets/images/about_sanctuary_desk_1798722155798.jpg')}
          alt="Quiet pale oak reading desk with linen notebooks and morning window light"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-12 max-w-prose space-y-5 text-base leading-[1.85] text-[#2A2F3D]">
        <p className="drop-cap">{SITE_CONFIG.mission}</p>
        <p>
          Too much online content around dreams and angel numbers trades in vague one-liners,
          manufactured urgency, or fear-driven predictions. Spiritual Meaning takes the opposite
          approach: treat recurring images and numbers as thoughtful mirrors inviting clearer
          attention, cultural curiosity, and grounded daily choices.
        </p>
        <p>
          Whether you arrive curious about{' '}
          <Link to="/angel-numbers/1111-meaning/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
            angel number 1111
          </Link>
          , looking up{' '}
          <Link to="/dream-dictionary/snakes-dream-meaning/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
            snakes in dreams
          </Link>
          , or checking your{' '}
          <Link to="/calculators/2027-personal-year-calculator/" className="text-[#8A651E] font-medium underline underline-offset-4 hover:text-[#161B2E]">
            2027 Personal Year
          </Link>
          , every guide here separates verified psychological or historical ideas from symbolic
          reflection transparently.
        </p>
      </div>

      <div className="mt-10 max-w-prose">
        <SocialShareBar
          title="About & Editorial Methodology | Spiritual Meaning"
          description="How Spiritual Meaning blends psychology, history, and grounded symbolism."
          path="/about/"
          imageAssetPath={OG_IMAGES.about.assetPath}
          label="Share this page"
          onNotify={onNotify}
        />
      </div>

      <div className="mt-16 pt-12 border-t border-[#DFD5C3] grid grid-cols-1 md:grid-cols-3 gap-8">
        {METHODOLOGY.map((item) => (
          <div key={item.index}>
            <p className="font-editorial text-xl text-[#8A651E] mb-2">{item.index}</p>
            <h2 className="font-editorial text-2xl font-medium text-[#161B2E] mb-2.5">{item.title}</h2>
            <p className="text-sm leading-relaxed text-[#5E6C7A]">{item.body}</p>
          </div>
        ))}
      </div>

      {/* Affiliate & Analytics Transparency */}
      <section className="mt-14 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-7 sm:p-9 space-y-4">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E]">
          Transparency &amp; Reader Trust
        </p>
        <h2 className="font-editorial text-3xl text-[#161B2E]">
          Affiliate Links, GA4 Analytics &amp; Promotional Data Use
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed text-[#2A2F3D]">
          <p>
            <strong>Affiliate Disclosure:</strong> All calculators, guides, and the 2027 Workbook
            are free. To support ongoing research and hosting, certain recommendations or
            promotional emails may include affiliate links that earn a small commission at no extra
            cost to you. Partnerships never shape our interpretations.
          </p>
          <p>
            <strong>Analytics &amp; Non-Sale Guarantee:</strong> With your consent, we use Google
            Analytics 4 (GA4) and privacy-respecting measurement tools to see which guides help
            most and evaluate our own promotional campaigns. IP anonymization is enabled, ad
            personalization is turned off, and reader data is <strong>never sold</strong>.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#8A651E]">
          {onOpenAffiliate && (
            <button
              type="button"
              onClick={onOpenAffiliate}
              className="underline underline-offset-4 hover:text-[#161B2E] cursor-pointer"
            >
              Read Full Affiliate Disclosure
            </button>
          )}
          {onOpenPrivacy && (
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="underline underline-offset-4 hover:text-[#161B2E] cursor-pointer"
            >
              Read Privacy Policy
            </button>
          )}
          {onOpenConsent && (
            <button
              type="button"
              onClick={onOpenConsent}
              className="underline underline-offset-4 hover:text-[#161B2E] cursor-pointer"
            >
              Manage Privacy Choices
            </button>
          )}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="underline underline-offset-4 hover:text-[#161B2E]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </section>

      {/* Community CTA with Official Logo */}
      <div className="mt-16 bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 celestial-grid-bg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl">
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Spiritual Meaning official logo"
            referrerPolicy="no-referrer"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
          />
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4B26A] mb-2">
              YouTube Community
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#FAF7F2]">
              Watch Weekly Deep Dives on {SITE_CONFIG.youtubeHandle}
            </h2>
            <p className="mt-3 text-sm text-[#C9CDD6] leading-relaxed">
              Calm video essays expanding on our written dream guides, angel number studies, and
              2027 Personal Year themes.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors whitespace-nowrap"
          >
            <span>Subscribe on YouTube</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            to={SITE_CONFIG.workbook.slug}
            className="inline-flex items-center gap-1.5 px-5 py-3 border border-[#FAF7F2]/30 hover:border-[#D4B26A] text-[#FAF7F2] text-sm font-medium rounded-sm transition-colors whitespace-nowrap"
          >
            <span>Free 2027 Workbook</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
