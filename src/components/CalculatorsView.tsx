import { useState, useEffect, useMemo } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  Copy,
  Check,
  Trash2,
  Download,
  Plus,
  ArrowRight,
  ChevronDown,
  Compass,
  Sparkles,
  BookOpen,
  Users,
} from 'lucide-react';
import {
  calculateLifePathAndCycle,
  calculateNameVibration,
  calculateCompatibility,
  decodeCustomAngelNumber,
} from '../utils/numerology';
import { ANGEL_NUMBERS, getAngelByNumber } from '../data/angelNumbers';
import { CALCULATORS, getCalculatorBySlug, type CalculatorMeta } from '../data/calculators';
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

interface SignLogEntry {
  id: string;
  date: string;
  number: string;
  note: string;
}

const INPUTS_KEY = 'spiritual_meaning_calc_inputs_v2';
const SIGNS_KEY = 'spiritual_meaning_sign_logs_v2';

interface SavedInputs {
  birthDate: string;
  targetYear: number;
  angelInput: string;
  nameInput: string;
  compatDateA: string;
  compatDateB: string;
}

const DEFAULT_INPUTS: SavedInputs = {
  birthDate: '1994-06-15',
  targetYear: 2027,
  angelInput: '1111',
  nameInput: 'Spiritual Meaning',
  compatDateA: '1992-03-11',
  compatDateB: '1994-08-24',
};

const TOOL_ICONS = {
  'life-path': Compass,
  'angel-decoder': Sparkles,
  'name-vibration': BookOpen,
  compatibility: Users,
} as const;

// Dynamic deep-dive recommendations keyed by Personal Year or Life Path digit
const CYCLE_LINKS: Record<
  number,
  { angelSlug: string; angelLabel: string; dreamLinks: { slug: string; label: string }[] }
> = {
  1: {
    angelSlug: '111-meaning',
    angelLabel: 'Angel Number 111 Meaning',
    dreamLinks: [
      { slug: 'keys-dream-meaning', label: 'Keys Dream Meaning' },
      { slug: 'baby-dream-meaning', label: 'Baby Dream Meaning' },
    ],
  },
  2: {
    angelSlug: '222-meaning',
    angelLabel: 'Angel Number 222 Meaning',
    dreamLinks: [
      { slug: 'water-dream-meaning', label: 'Water Dream Meaning' },
      { slug: 'ex-partner-dream-meaning', label: 'Ex-Partner Dream Meaning' },
    ],
  },
  3: {
    angelSlug: '333-meaning',
    angelLabel: 'Angel Number 333 Meaning',
    dreamLinks: [
      { slug: 'teeth-falling-out-dream-meaning', label: 'Teeth Falling Out Dream Meaning' },
      { slug: 'flying-dream-meaning', label: 'Flying Dream Meaning' },
    ],
  },
  4: {
    angelSlug: '444-meaning',
    angelLabel: 'Angel Number 444 Meaning',
    dreamLinks: [
      { slug: 'house-dream-meaning', label: 'House Dream Meaning' },
      { slug: 'falling-dream-meaning', label: 'Falling Dream Meaning' },
    ],
  },
  5: {
    angelSlug: '555-meaning',
    angelLabel: 'Angel Number 555 Meaning',
    dreamLinks: [
      { slug: 'snakes-dream-meaning', label: 'Snakes Dream Meaning' },
      { slug: 'moving-house-dream-meaning', label: 'Moving House Dream Meaning' },
    ],
  },
  6: {
    angelSlug: '666-meaning',
    angelLabel: 'Angel Number 666 Meaning',
    dreamLinks: [
      { slug: 'house-dream-meaning', label: 'House Dream Meaning' },
      { slug: 'baby-dream-meaning', label: 'Baby Dream Meaning' },
    ],
  },
  7: {
    angelSlug: '777-meaning',
    angelLabel: 'Angel Number 777 Meaning',
    dreamLinks: [
      { slug: 'mirror-dream-meaning', label: 'Mirror Dream Meaning' },
      { slug: 'ocean-dream-meaning', label: 'Ocean Dream Meaning' },
    ],
  },
  8: {
    angelSlug: '888-meaning',
    angelLabel: 'Angel Number 888 Meaning',
    dreamLinks: [
      { slug: 'keys-dream-meaning', label: 'Keys Dream Meaning' },
      { slug: 'fire-dream-meaning', label: 'Fire Dream Meaning' },
    ],
  },
  9: {
    angelSlug: '999-meaning',
    angelLabel: 'Angel Number 999 Meaning',
    dreamLinks: [
      { slug: 'death-transformation-dream-meaning', label: 'Death & Transformation Dream Meaning' },
      { slug: 'ex-partner-dream-meaning', label: 'Ex-Partner Dream Meaning' },
    ],
  },
};

function CycleRingSvg({
  cycleRing,
  selectedYear,
  onSelectYear,
}: {
  cycleRing: { calendarYear: number; personalYear: number; label: string; isSelected: boolean }[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
}) {
  const cx = 160;
  const cy = 160;
  const radius = 114;

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 320 320"
        className="w-full max-w-[300px] h-auto"
        role="img"
        aria-label="Interactive 9-year personal numerology cycle ring"
      >
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#DFD5C3" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={radius - 30} fill="none" stroke="#DFD5C3" strokeWidth="0.75" strokeDasharray="3 4" />
        <circle cx={cx} cy={cy} r="46" fill="#111625" />
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#D4B26A" fontSize="11" letterSpacing="1.6" className="font-sans uppercase">
          {selectedYear}
        </text>
        <text x={cx} y={cy + 22} textAnchor="middle" fill="#FAF7F2" fontSize="30" className="font-editorial tabular-nums">
          {cycleRing.find((c) => c.calendarYear === selectedYear)?.personalYear ?? ''}
        </text>

        {cycleRing.map((item, idx) => {
          const angle = (idx / 9) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const active = item.calendarYear === selectedYear;

          return (
            <g key={item.calendarYear} onClick={() => onSelectYear(item.calendarYear)} className="cursor-pointer">
              <line
                x1={cx + Math.cos(angle) * 49}
                y1={cy + Math.sin(angle) * 49}
                x2={cx + Math.cos(angle) * (radius - 22)}
                y2={cy + Math.sin(angle) * (radius - 22)}
                stroke={active ? '#B88E3A' : '#DFD5C3'}
                strokeWidth={active ? '1.5' : '0.75'}
              />
              <circle
                cx={x}
                cy={y}
                r={active ? 22 : 17}
                fill={active ? '#161B2E' : '#FAF7F2'}
                stroke={active ? '#B88E3A' : '#C9BCA6'}
                strokeWidth={active ? '1.5' : '1'}
              />
              <text
                x={x}
                y={y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={active ? '#D4B26A' : '#161B2E'}
                fontSize={active ? '14' : '12'}
                fontWeight="600"
                className="tabular-nums"
              >
                {item.personalYear}
              </text>
              <text
                x={cx + Math.cos(angle) * (radius + 32)}
                y={cy + Math.sin(angle) * (radius + 32) + 3}
                textAnchor="middle"
                fill={active ? '#161B2E' : '#5E6C7A'}
                fontSize="10"
                fontWeight={active ? '600' : '400'}
                className="tabular-nums"
              >
                {item.calendarYear}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-xs text-[#5E6C7A] text-center">
        Click any year on the ring to inspect its Personal Year theme.
      </p>
    </div>
  );
}

interface CalculatorsViewProps {
  onNotify: (message: string) => void;
}

export function CalculatorsView({ onNotify }: CalculatorsViewProps) {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const activeMeta: CalculatorMeta | undefined = slug ? getCalculatorBySlug(slug) : undefined;

  const [inputs, setInputs] = useState<SavedInputs>(() => {
    try {
      const saved = localStorage.getItem(INPUTS_KEY);
      if (saved) return { ...DEFAULT_INPUTS, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return DEFAULT_INPUTS;
  });

  const [signLogs, setSignLogs] = useState<SignLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(SIGNS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [logDate, setLogDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [logNote, setLogNote] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Allow navigation state from quick lookup or angel number guides to prefill decoder
  useEffect(() => {
    const state = location.state as { prefillAngel?: string } | null;
    if (state?.prefillAngel) {
      setInputs((prev) => ({ ...prev, angelInput: state.prefillAngel! }));
    }
  }, [location.state]);

  useEffect(() => {
    try {
      localStorage.setItem(INPUTS_KEY, JSON.stringify(inputs));
    } catch {
      // ignore
    }
  }, [inputs]);

  useEffect(() => {
    try {
      localStorage.setItem(SIGNS_KEY, JSON.stringify(signLogs));
    } catch {
      // ignore
    }
  }, [signLogs]);

  const lifePathResult = useMemo(
    () => calculateLifePathAndCycle(inputs.birthDate, inputs.targetYear),
    [inputs.birthDate, inputs.targetYear]
  );
  const nameResult = useMemo(() => calculateNameVibration(inputs.nameInput), [inputs.nameInput]);
  const compatResult = useMemo(
    () => calculateCompatibility(inputs.compatDateA, inputs.compatDateB),
    [inputs.compatDateA, inputs.compatDateB]
  );

  const cleanedAngel = inputs.angelInput.replace(/\D/g, '');
  const exactAngel = getAngelByNumber(cleanedAngel);
  const customAngel = !exactAngel && cleanedAngel ? decodeCustomAngelNumber(cleanedAngel) : null;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
    setCopiedId(id);
    onNotify('Result copied to clipboard.');
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  const handleAddSignLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanedAngel) return;
    setSignLogs((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date: logDate,
        number: cleanedAngel,
        note: logNote.trim() || 'Paused to notice this sequence.',
      },
      ...prev,
    ]);
    setLogNote('');
    onNotify(`Logged ${cleanedAngel} to your personal sign journal.`);
  };

  const handleExportLogs = () => {
    if (signLogs.length === 0) return;
    const text = [
      'SPIRITUAL MEANING — PERSONAL ANGEL NUMBER SIGN LOG',
      '==================================================',
      '',
      ...signLogs.map((l) => `${l.date}  |  ${l.number}  —  ${l.note}`),
      '',
      SITE_CONFIG.youtubeUrl,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Spiritual-Meaning-Sign-Log.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    onNotify('Sign log exported as text file.');
  };

  // Hub View: /calculators/
  if (!activeMeta) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <SeoHead
          title="Free Numerology & Sign Calculators | Spiritual Meaning"
          description="Use four free browser-based reflection tools: 2027 Personal Year & Life Path Calculator, Angel Number Decoder & Sign Logger, Name Numerology, and Compatibility."
          path="/calculators/"
          ogImage={OG_IMAGES.calculators}
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: 'Calculators', path: '/calculators/' },
          ]}
          schemas={[
            {
              '@type': 'CollectionPage',
              name: 'Free Numerology & Sign Calculators',
              description:
                'Four free browser-based reflection tools: 2027 Personal Year & Life Path Calculator, Angel Number Decoder & Sign Logger, Name Numerology, and Compatibility.',
              url: buildCanonicalUrl('/calculators/'),
              primaryImageOfPage: buildAbsoluteImageUrl(OG_IMAGES.calculators.assetPath),
              mainEntity: {
                '@type': 'ItemList',
                numberOfItems: CALCULATORS.length,
                itemListElement: CALCULATORS.map((calc, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: calc.title,
                  url: buildCanonicalUrl(calc.path),
                })),
              },
            },
          ]}
        />
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Calculators' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-[#DFD5C3]">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
              Interactive Utility Hub
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E] leading-[1.08]">
              Free Numerology &amp; Symbolism Calculators
            </h1>
            <p className="mt-4 text-base text-[#5E6C7A] leading-relaxed max-w-2xl">
              Every tool runs privately in your browser with transparent formulas, edge-case notes,
              and zero login required. Select a dedicated calculator below.
            </p>
            <div className="mt-6">
              <SocialShareBar
                title="Free Numerology & Sign Calculators | Spiritual Meaning"
                description="Four free browser-based tools: 2027 Personal Year & Life Path, Angel Number Decoder, Name Numerology, and Compatibility."
                path="/calculators/"
                imageAssetPath={OG_IMAGES.calculators.assetPath}
                label="Share tools"
                compact
                onNotify={onNotify}
              />
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#DFD5C3] bg-[#111625]">
              <img
                src={withBase(OG_IMAGES.calculators.assetPath)}
                alt={OG_IMAGES.calculators.alt}
                width={OG_IMAGES.calculators.width}
                height={OG_IMAGES.calculators.height}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2 font-editorial text-xs italic text-[#5E6C7A]">
              Four free browser-based calculators with full step-by-step reductions.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
          {CALCULATORS.map((calc) => {
            const Icon = TOOL_ICONS[calc.id];
            return (
              <Link
                key={calc.slug}
                to={calc.path}
                className="group bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] hover:bg-[#F2ECE1]/60 rounded-sm p-7 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <Icon className="w-6 h-6 text-[#8A651E] mb-5" strokeWidth={1.5} />
                  <h2 className="font-editorial text-3xl font-medium text-[#161B2E] leading-snug">
                    {calc.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E6C7A]">{calc.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161B2E] group-hover:text-[#8A651E] transition-colors">
                  <span>Open {calc.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-14 bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 celestial-grid-bg">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4B26A] mb-2">
              Free Companion Resource
            </p>
            <h2 className="font-editorial text-3xl text-[#FAF7F2]">
              Pair your numbers with the Free 2027 Personal Year Workbook
            </h2>
            <p className="mt-2 text-sm text-[#C9CDD6]">
              Printable quarterly reflection spreads, monthly prompts, and synchronicity tracking sheets.
            </p>
          </div>
          <Link
            to={SITE_CONFIG.workbook.slug}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Download Free Workbook</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    );
  }

  const cycleLinks = lifePathResult ? CYCLE_LINKS[lifePathResult.personalYear] : CYCLE_LINKS[1];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SeoHead
        title={activeMeta.metaTitle}
        description={activeMeta.metaDescription}
        path={activeMeta.path}
        ogImage={OG_IMAGES.calculators}
        ogImageAlt={`${activeMeta.title} — Spiritual Meaning`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Calculators', path: '/calculators/' },
          { name: activeMeta.shortTitle, path: activeMeta.path },
        ]}
        schemas={[
          {
            '@type': 'WebApplication',
            name: activeMeta.title,
            url: buildCanonicalUrl(activeMeta.path),
            image: buildAbsoluteImageUrl(OG_IMAGES.calculators.assetPath),
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'All',
            browserRequirements: 'Requires JavaScript',
            inLanguage: 'en',
            isAccessibleForFree: true,
            description: activeMeta.metaDescription,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.brandName,
              logo: buildOrganizationLogoSchema(),
            },
          },
          {
            '@type': 'HowTo',
            name: activeMeta.formulaHeading,
            description: activeMeta.summary,
            totalTime: 'PT1M',
            step: activeMeta.formulaSteps.map((step, i) => ({
              '@type': 'HowToStep',
              position: i + 1,
              text: step,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: activeMeta.faqs.map((faq) => ({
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
          { label: 'Calculators', to: '/calculators/' },
          { label: activeMeta.shortTitle },
        ]}
      />

      {/* Heading + Sibling Tool Links */}
      <div className="pb-8 border-b border-[#DFD5C3]">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
          Free Interactive Calculator
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E] leading-[1.08] max-w-3xl">
          {activeMeta.title}
        </h1>
        <p className="mt-3 text-base text-[#5E6C7A] max-w-2xl leading-relaxed">
          {activeMeta.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {CALCULATORS.map((calc) => {
            const active = calc.slug === activeMeta.slug;
            return (
              <Link
                key={calc.slug}
                to={calc.path}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#161B2E] border-[#161B2E] text-[#FAF7F2]'
                    : 'bg-[#FAF7F2] border-[#DFD5C3] text-[#2A2F3D] hover:border-[#8A651E]'
                }`}
              >
                {calc.shortTitle}
              </Link>
            );
          })}
        </div>

        <div className="mt-5">
          <SocialShareBar
            title={activeMeta.title}
            description={
              activeMeta.id === 'life-path' && lifePathResult
                ? `My Life Path is ${lifePathResult.lifePath.value} (${lifePathResult.meaning.archetype}) and my ${lifePathResult.personalYearTarget} Personal Year is ${lifePathResult.personalYear}.`
                : activeMeta.id === 'angel-decoder' && cleanedAngel
                  ? `Decoding angel number ${cleanedAngel} on Spiritual Meaning.`
                  : activeMeta.id === 'name-vibration' && nameResult && inputs.nameInput.trim()
                    ? `"${inputs.nameInput.trim()}" reduces to ${nameResult.pythagorean.reduced.value} (Pythagorean) on Spiritual Meaning.`
                    : activeMeta.id === 'compatibility' && compatResult
                      ? `Life Path ${compatResult.personA.lifePath.value} & ${compatResult.personB.lifePath.value}: ${compatResult.score}% symbolic harmony.`
                      : activeMeta.summary
            }
            path={activeMeta.path}
            imageAssetPath={OG_IMAGES.calculators.assetPath}
            label="Share calculator"
            compact
            onNotify={onNotify}
          />
        </div>
      </div>

      {/* TOOL A: Life Path & 2027 Personal Year */}
      {activeMeta.id === 'life-path' && (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            <div>
              <label htmlFor="lp-birthdate" className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
                Birth Date
              </label>
              <input
                id="lp-birthdate"
                type="date"
                value={inputs.birthDate}
                onChange={(e) => setInputs((p) => ({ ...p, birthDate: e.target.value }))}
                className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm text-[#161B2E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
                Forecast Year
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[2026, 2027, 2028, 2029].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, targetYear: yr }))}
                    className={`py-2.5 text-sm font-medium tabular-nums rounded-sm border transition-colors cursor-pointer ${
                      inputs.targetYear === yr
                        ? 'bg-[#161B2E] border-[#161B2E] text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] border-[#C9BCA6] text-[#2A2F3D] hover:border-[#8A651E]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            {lifePathResult && (
              <div className="pt-5 border-t border-[#DFD5C3] space-y-1.5 text-sm text-[#2A2F3D] tabular-nums">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A651E] mb-2">
                  Exact Reduction Steps
                </p>
                <p>Month ({lifePathResult.monthRaw}) → <strong>{lifePathResult.monthReduced.value}</strong></p>
                <p>Day ({lifePathResult.dayRaw}) → <strong>{lifePathResult.dayReduced.value}</strong></p>
                <p>Year ({lifePathResult.yearRaw}) → <strong>{lifePathResult.yearReduced.value}</strong></p>
                <p className="pt-1 border-t border-[#DFD5C3]/70">
                  Total ({lifePathResult.totalBeforeFinal}) → Life Path <strong>{lifePathResult.lifePath.value}</strong>
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-8">
            {lifePathResult && (
              <>
                <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DFD5C3]">
                    <div>
                      <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8A651E]">
                        Life Path {lifePathResult.lifePath.value} · {lifePathResult.personalYearTarget} Forecast
                      </p>
                      <h2 className="mt-1 font-editorial text-3xl sm:text-4xl text-[#161B2E]">
                        {lifePathResult.meaning.archetype}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'lp',
                          `Spiritual Meaning Profile — Life Path ${lifePathResult.lifePath.value} (${lifePathResult.meaning.archetype}), ${lifePathResult.personalYearTarget} Personal Year ${lifePathResult.personalYear} (${lifePathResult.personalYearInfo.label}), Personal Month ${lifePathResult.personalMonth}.`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#C9BCA6] hover:bg-[#F2ECE1] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === 'lp' ? <Check className="w-3.5 h-3.5 text-[#8A651E]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'lp' ? 'Copied' : 'Copy Result'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pb-6 border-b border-[#DFD5C3]">
                    <div>
                      <p className="text-xs text-[#5E6C7A]">Life Path</p>
                      <p className="mt-1 font-editorial text-4xl text-[#161B2E] tabular-nums">{lifePathResult.lifePath.value}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5E6C7A]">{lifePathResult.personalYearTarget} Year</p>
                      <p className="mt-1 font-editorial text-4xl text-[#8A651E] tabular-nums">{lifePathResult.personalYear}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#5E6C7A]">Personal Month</p>
                      <p className="mt-1 font-editorial text-4xl text-[#161B2E] tabular-nums">{lifePathResult.personalMonth}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed text-[#2A2F3D]">
                    <div>
                      <h3 className="font-editorial text-xl text-[#161B2E] mb-1.5">Life Path Essence</h3>
                      <p>{lifePathResult.meaning.summary}</p>
                      <p className="mt-2.5 text-[#5E6C7A]"><strong className="text-[#161B2E]">Gifts:</strong> {lifePathResult.meaning.gifts}</p>
                    </div>
                    <div>
                      <h3 className="font-editorial text-xl text-[#161B2E] mb-1.5">
                        Year {lifePathResult.personalYear}: {lifePathResult.personalYearInfo.label}
                      </h3>
                      <p>{lifePathResult.personalYearInfo.theme}</p>
                      <p className="mt-2.5 text-[#5E6C7A]"><strong className="text-[#161B2E]">Guidance:</strong> {lifePathResult.personalYearInfo.reflection}</p>
                    </div>
                  </div>

                  {/* Dynamic Internal Links tailored to Personal Year */}
                  {cycleLinks && (
                    <div className="pt-5 border-t border-[#DFD5C3]">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E] mb-2.5">
                        Recommended Deep Dives for Personal Year {lifePathResult.personalYear}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <Link
                          to={`/angel-numbers/${cycleLinks.angelSlug}/`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#F2ECE1] border border-[#C9BCA6] text-[#161B2E] hover:border-[#8A651E] rounded-sm transition-colors"
                        >
                          <span>{cycleLinks.angelLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        {cycleLinks.dreamLinks.map((d) => (
                          <Link
                            key={d.slug}
                            to={`/dream-dictionary/${d.slug}/`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FAF7F2] border border-[#C9BCA6] text-[#161B2E] hover:border-[#8A651E] rounded-sm transition-colors"
                          >
                            <span>{d.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 9-Year Ring */}
                <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="w-full md:w-1/2">
                    <CycleRingSvg
                      cycleRing={lifePathResult.cycleRing}
                      selectedYear={inputs.targetYear}
                      onSelectYear={(yr) => setInputs((p) => ({ ...p, targetYear: yr }))}
                    />
                  </div>
                  <div className="w-full md:w-1/2 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E]">
                      Nine-Year Arc
                    </p>
                    <div className="divide-y divide-[#DFD5C3]/80 text-sm">
                      {lifePathResult.cycleRing.map((item) => (
                        <button
                          key={item.calendarYear}
                          type="button"
                          onClick={() => setInputs((p) => ({ ...p, targetYear: item.calendarYear }))}
                          className={`w-full flex items-center justify-between py-2 text-left cursor-pointer ${
                            item.calendarYear === inputs.targetYear
                              ? 'text-[#161B2E] font-semibold'
                              : 'text-[#5E6C7A] hover:text-[#161B2E]'
                          }`}
                        >
                          <span className="tabular-nums">{item.calendarYear}</span>
                          <span className="tabular-nums">Year {item.personalYear} · {item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TOOL B: Angel Number Decoder & Personal Sign Logger */}
      {activeMeta.id === 'angel-decoder' && (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-5">
              <div>
                <label htmlFor="angel-input" className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
                  Enter Any Angel Number or Repeating Sequence
                </label>
                <input
                  id="angel-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  value={inputs.angelInput}
                  onChange={(e) => setInputs((p) => ({ ...p, angelInput: e.target.value.replace(/\D/g, '') }))}
                  placeholder="1111"
                  className="w-full min-h-[52px] px-4 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm font-editorial text-3xl text-[#161B2E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {ANGEL_NUMBERS.map((a) => (
                  <button
                    key={a.number}
                    type="button"
                    onClick={() => setInputs((p) => ({ ...p, angelInput: a.number }))}
                    className={`px-3 py-1.5 text-xs font-medium tabular-nums rounded-sm border cursor-pointer ${
                      cleanedAngel === a.number
                        ? 'bg-[#161B2E] border-[#161B2E] text-[#FAF7F2]'
                        : 'bg-[#FAF7F2] border-[#C9BCA6] text-[#2A2F3D] hover:border-[#8A651E]'
                    }`}
                  >
                    {a.number}
                  </button>
                ))}
              </div>
            </div>

            {exactAngel && (
              <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#DFD5C3]">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8A651E]">
                      Angel Number {exactAngel.number} · {exactAngel.theme}
                    </p>
                    <h2 className="mt-1 font-editorial text-3xl text-[#161B2E]">{exactAngel.title}</h2>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy('angel', `Angel Number ${exactAngel.number}: ${exactAngel.quickAnswer}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#C9BCA6] rounded-sm hover:bg-[#F2ECE1] cursor-pointer"
                    >
                      {copiedId === 'angel' ? <Check className="w-3.5 h-3.5 text-[#8A651E]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'angel' ? 'Copied' : 'Copy'}</span>
                    </button>
                    <Link
                      to={`/angel-numbers/${exactAngel.slug}/`}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#161B2E] text-[#FAF7F2] rounded-sm hover:bg-[#232B45]"
                    >
                      <span>Read Full {exactAngel.number} Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{exactAngel.quickAnswer}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm leading-relaxed">
                  <div><h3 className="font-editorial text-xl text-[#161B2E] mb-1">Love</h3><p>{exactAngel.lifeInterpretations.love}</p></div>
                  <div><h3 className="font-editorial text-xl text-[#161B2E] mb-1">Career</h3><p>{exactAngel.lifeInterpretations.career}</p></div>
                  <div><h3 className="font-editorial text-xl text-[#161B2E] mb-1">Inner Growth</h3><p>{exactAngel.lifeInterpretations.innerGrowth}</p></div>
                  <div><h3 className="font-editorial text-xl text-[#161B2E] mb-1">Action Step</h3><p>{exactAngel.actionStep}</p></div>
                </div>
              </div>
            )}

            {customAngel && (
              <div className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8A651E]">
                  Custom Digit-Reduction Decoder
                </p>
                <h2 className="font-editorial text-3xl text-[#161B2E] tabular-nums">
                  {customAngel.input} → Root {customAngel.root}{customAngel.isMaster ? ' (Master Number)' : ''}
                </h2>
                <p className="text-sm text-[#5E6C7A] tabular-nums">
                  Digit sum: {customAngel.input.split('').join(' + ')} = {customAngel.sum} → <strong>{customAngel.root}</strong>
                </p>
                <p className="text-sm leading-relaxed text-[#2A2F3D]">{customAngel.coreTheme}</p>
                <div className="pt-2">
                  <Link
                    to={`/angel-numbers/${CYCLE_LINKS[customAngel.root > 9 ? 1 : customAngel.root]?.angelSlug ?? '111-meaning'}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A651E] hover:text-[#161B2E]"
                  >
                    <span>Explore matching root angel number guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-editorial text-2xl text-[#161B2E]">Personal Sign Logger</h2>
                <p className="text-xs text-[#5E6C7A] mt-1">Stored privately inside your browser.</p>
              </div>
              <button
                type="button"
                disabled={signLogs.length === 0}
                onClick={handleExportLogs}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#C9BCA6] bg-[#FAF7F2] rounded-sm hover:bg-[#EAE1D2] disabled:opacity-40 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export .txt</span>
              </button>
            </div>
            <form onSubmit={handleAddSignLog} className="space-y-3 pt-2 border-t border-[#DFD5C3]">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  aria-label="Sighting date"
                  value={logDate}
                  onChange={(e) => setLogDate(e.target.value)}
                  className="min-h-[42px] px-3 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-xs tabular-nums"
                />
                <input
                  type="text"
                  readOnly
                  aria-label="Sighting number"
                  value={cleanedAngel || '—'}
                  className="min-h-[42px] px-3 bg-[#EAE1D2]/60 border border-[#C9BCA6] rounded-sm text-sm font-semibold tabular-nums"
                />
              </div>
              <textarea
                rows={2}
                value={logNote}
                onChange={(e) => setLogNote(e.target.value)}
                placeholder="Where were you and what felt active in your mind?"
                className="w-full p-3 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
              />
              <button
                type="submit"
                disabled={!cleanedAngel}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#161B2E] text-[#FAF7F2] text-sm font-semibold rounded-sm hover:bg-[#232B45] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Log This Sign</span>
              </button>
            </form>
            <div className="pt-3 border-t border-[#DFD5C3]">
              {signLogs.length === 0 ? (
                <p className="text-xs text-[#5E6C7A] italic text-center py-4">
                  No sightings saved yet. Log your first sequence above.
                </p>
              ) : (
                <ul className="divide-y divide-[#DFD5C3] max-h-[320px] overflow-y-auto">
                  {signLogs.map((entry) => (
                    <li key={entry.id} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-[#5E6C7A] tabular-nums">
                          <strong className="text-[#161B2E] text-sm">{entry.number}</strong> · {entry.date}
                        </p>
                        <p className="mt-1 text-sm text-[#2A2F3D] break-words">{entry.note}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSignLogs((prev) => prev.filter((item) => item.id !== entry.id))}
                        aria-label={`Remove ${entry.number} log`}
                        className="p-1.5 text-[#5E6C7A] hover:text-[#9A3412] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TOOL C: Name Numerology */}
      {activeMeta.id === 'name-vibration' && (
        <div className="mt-10 space-y-8">
          <div className="max-w-2xl bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            <label htmlFor="name-input" className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
              Name, Creative Project, or Intention
            </label>
            <input
              id="name-input"
              type="text"
              value={inputs.nameInput}
              onChange={(e) => setInputs((p) => ({ ...p, nameInput: e.target.value }))}
              placeholder="Enter any name or phrase..."
              className="w-full min-h-[50px] px-4 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm font-editorial text-2xl text-[#161B2E] focus:outline-none focus:ring-2 focus:ring-[#B88E3A]"
            />
          </div>
          {nameResult && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {(
                [
                  { key: 'pythagorean', label: 'Pythagorean System (1–9)', data: nameResult.pythagorean },
                  { key: 'chaldean', label: 'Chaldean System (1–8)', data: nameResult.chaldean },
                ] as const
              ).map(({ key, label, data }) => (
                <div key={key} className="bg-[#FAF7F2] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFD5C3]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A651E]">{label}</p>
                      <h2 className="mt-1 font-editorial text-3xl text-[#161B2E]">{data.meaning.archetype}</h2>
                    </div>
                    <span className="font-editorial text-5xl text-[#161B2E] tabular-nums">{data.reduced.value}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#2A2F3D]">{data.meaning.summary}</p>
                  <div className="pt-4 border-t border-[#DFD5C3]">
                    <p className="text-xs text-[#5E6C7A] tabular-nums mb-2.5">
                      Letter total {data.rawTotal} → {data.reduced.steps.join(' → ')}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {data.letters.map((item, i) => (
                        <div key={`${key}-${i}`} className="w-8 py-1.5 flex flex-col items-center bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm">
                          <span className="text-xs font-semibold text-[#161B2E] leading-none">{item.char}</span>
                          <span className="mt-1 text-[10px] text-[#8A651E] tabular-nums leading-none">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 flex items-center justify-between">
                    <Link
                      to={`/angel-numbers/${CYCLE_LINKS[data.reduced.value > 9 ? 1 : data.reduced.value]?.angelSlug ?? '111-meaning'}/`}
                      className="text-xs font-semibold text-[#8A651E] hover:text-[#161B2E]"
                    >
                      Related angel number guide
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleCopy(key, `"${inputs.nameInput}" (${label}): ${data.reduced.value} — ${data.meaning.archetype}.`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#C9BCA6] rounded-sm hover:bg-[#F2ECE1] cursor-pointer"
                    >
                      {copiedId === key ? <Check className="w-3.5 h-3.5 text-[#8A651E]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === key ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TOOL D: Compatibility */}
      {activeMeta.id === 'compatibility' && (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 bg-[#F2ECE1] border border-[#DFD5C3] rounded-sm p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="compat-a" className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
                First Birth Date
              </label>
              <input
                id="compat-a"
                type="date"
                value={inputs.compatDateA}
                onChange={(e) => setInputs((p) => ({ ...p, compatDateA: e.target.value }))}
                className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="compat-b" className="block text-xs font-semibold uppercase tracking-wider text-[#2A2F3D] mb-2">
                Second Birth Date
              </label>
              <input
                id="compat-b"
                type="date"
                value={inputs.compatDateB}
                onChange={(e) => setInputs((p) => ({ ...p, compatDateB: e.target.value }))}
                className="w-full min-h-[46px] px-3.5 bg-[#FAF7F2] border border-[#C9BCA6] rounded-sm text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            {compatResult && (
              <div className="bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm p-6 sm:p-10 space-y-6 celestial-grid-bg">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#FAF7F2]/12">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#D4B26A]">{compatResult.tone}</p>
                    <h2 className="mt-1 font-editorial text-3xl sm:text-4xl">
                      Life Path {compatResult.personA.lifePath.value} &amp; {compatResult.personB.lifePath.value}
                    </h2>
                  </div>
                  <p className="font-editorial text-5xl text-[#D4B26A] tabular-nums">{compatResult.score}%</p>
                </div>
                <div className="w-full h-1.5 bg-[#FAF7F2]/10"><div className="h-full bg-[#D4B26A]" style={{ width: `${compatResult.score}%` }} /></div>
                <p className="text-sm sm:text-base leading-relaxed text-[#E3E6EC]">{compatResult.summary}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#D6DAE2]">
                  <div>
                    <h3 className="font-editorial text-xl text-[#D4B26A] mb-2">Shared Strengths</h3>
                    <ul className="space-y-1.5">{compatResult.strengths.map((s) => <li key={s}>— {s}</li>)}</ul>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl text-[#D4B26A] mb-2">Growth Lessons</h3>
                    <ul className="space-y-1.5">{compatResult.lessons.map((l) => <li key={l}>— {l}</li>)}</ul>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#FAF7F2]/12 flex flex-wrap items-center justify-between gap-3">
                  <Link to="/angel-numbers/222-meaning/" className="text-xs font-medium text-[#D4B26A] hover:text-[#FAF7F2]">
                    Explore Angel Number 222 (Harmony &amp; Partnership)
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleCopy('compat', `Life Path ${compatResult.personA.lifePath.value} & ${compatResult.personB.lifePath.value} — ${compatResult.score}% Symbolic Harmony.`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#D4B26A] text-[#111625] rounded-sm cursor-pointer"
                  >
                    {copiedId === 'compat' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'compat' ? 'Copied' : 'Copy Pairing Card'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Formula Methodology & Edge-Case Note */}
      <div className="mt-16 pt-12 border-t border-[#DFD5C3] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-editorial text-3xl text-[#161B2E]">{activeMeta.formulaHeading}</h2>
          <ol className="space-y-3 text-sm leading-relaxed text-[#2A2F3D]">
            {activeMeta.formulaSteps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="font-editorial text-lg text-[#8A651E] tabular-nums shrink-0">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="pt-3 text-sm leading-relaxed text-[#5E6C7A]">{activeMeta.edgeCaseNote}</p>
        </div>

        <div className="lg:col-span-5 bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#D4B26A] mb-2">Free Printable Companion</p>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#FAF7F2]">
              {SITE_CONFIG.workbook.title}
            </h3>
            <p className="mt-2 text-sm text-[#C9CDD6] leading-relaxed">
              Map your quarterly focus, track recurring synchronicities, and revisit these formulas offline.
            </p>
          </div>
          <Link
            to={SITE_CONFIG.workbook.slug}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors w-fit"
          >
            <span>Get the Free 2027 Workbook</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Calculator FAQs */}
      <div className="mt-14 pt-12 border-t border-[#DFD5C3] max-w-4xl">
        <h2 className="font-editorial text-3xl text-[#161B2E] mb-6">Frequently Asked Questions</h2>
        <div className="divide-y divide-[#DFD5C3] border-y border-[#DFD5C3]">
          {activeMeta.faqs.map((faq, idx) => {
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
    </section>
  );
}
