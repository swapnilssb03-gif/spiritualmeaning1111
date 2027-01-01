import fs from 'fs';
import path from 'path';
import { ANGEL_NUMBERS } from '../src/data/angelNumbers/index.ts';
import { DREAM_SYMBOLS } from '../src/data/dreamSymbols/index.ts';
import { CALCULATORS } from '../src/data/calculators.ts';
import { FAQS } from '../src/data/faqs.ts';
import {
  DEFAULT_SITE_URL,
  OG_IMAGES,
  toAbsoluteAssetUrl,
  type OgImageEntry,
} from '../src/config/ogMeta.ts';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found — run vite build before generate-og-pages.ts');
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
const baseHtml = fs.readFileSync(templatePath, 'utf8');

const BRAND_NAME = 'Spiritual Meaning';
const YOUTUBE_URL = 'https://www.youtube.com/@spiritualmeaning1111/';
const INSTAGRAM_URL = 'https://www.instagram.com/spiritualmeaning1111/';
const FACEBOOK_URL = 'https://www.facebook.com/spiritualmeaning1111';
const CONTACT_EMAIL = 'dreamsignals@yahoo.com';
const PUBLISHED_DATE = '2026-01-15';
const WORKBOOK_TITLE = 'Free 2027 Personal Year Numerology Workbook';
const WORKBOOK_SUBTITLE =
  '2027 adds up to 11. A 35-page fillable and printable reflection workbook to find your number, close 2026, plan all 12 months, and track your signs.';

interface Breadcrumb {
  name: string;
  path: string;
}

interface PageMeta {
  routePath: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  ogImage: OgImageEntry;
  ogImageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  breadcrumbs?: Breadcrumb[];
  schemas: Record<string, unknown>[];
}

function canonical(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${siteUrl}${normalized}`;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function logoSchema() {
  return {
    '@type': 'ImageObject',
    url: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.logoFallback.assetPath),
    width: OG_IMAGES.logoFallback.width,
    height: OG_IMAGES.logoFallback.height,
  };
}

function orgSchema() {
  return {
    '@type': 'Organization',
    '@id': `${canonical('/')}#organization`,
    name: BRAND_NAME,
    url: canonical('/'),
    logo: logoSchema(),
    email: CONTACT_EMAIL,
    sameAs: [YOUTUBE_URL, INSTAGRAM_URL, FACEBOOK_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial inquiries',
      email: CONTACT_EMAIL,
    },
  };
}

function buildHtml(meta: PageMeta): string {
  const url = canonical(meta.routePath);
  const chosenImg = meta.ogImage || OG_IMAGES.logoFallback;
  const imgUrl = toAbsoluteAssetUrl(siteUrl, chosenImg.assetPath);
  const imgAlt = meta.ogImageAlt || chosenImg.alt;

  const graph: Record<string, unknown>[] = [...meta.schemas];
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: canonical(b.path),
      })),
    });
  }

  const jsonLd = JSON.stringify(
    graph.length === 1
      ? { '@context': 'https://schema.org', ...graph[0] }
      : { '@context': 'https://schema.org', '@graph': graph }
  ).replace(/</g, '\\u003c');

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(url)}" />`
  );

  const replaceMeta = (pattern: RegExp, replacement: string) => {
    html = html.replace(pattern, replacement);
  };

  replaceMeta(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${meta.ogType}" />`
  );
  replaceMeta(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(url)}" />`
  );
  replaceMeta(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  replaceMeta(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(imgUrl)}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:secure_url" content="${escapeAttr(imgUrl)}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:type" content="${chosenImg.type}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:width" content="${chosenImg.width}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:height" content="${chosenImg.height}" />`
  );
  replaceMeta(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeAttr(imgAlt)}" />`
  );

  replaceMeta(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${escapeAttr(url)}" />`
  );
  replaceMeta(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  replaceMeta(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  replaceMeta(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(imgUrl)}" />`
  );
  replaceMeta(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${escapeAttr(imgAlt)}" />`
  );

  if (meta.ogType === 'article' && (meta.publishedTime || meta.modifiedTime)) {
    const articleTags = [
      meta.publishedTime
        ? `    <meta property="article:published_time" content="${escapeAttr(meta.publishedTime)}" />`
        : '',
      meta.modifiedTime
        ? `    <meta property="article:modified_time" content="${escapeAttr(meta.modifiedTime)}" />`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
    html = html.replace('</head>', `${articleTags}\n  </head>`);
  }

  html = html.replace(
    /<script id="spiritual-meaning-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="spiritual-meaning-jsonld" type="application/ld+json">${jsonLd}</script>`
  );

  return html;
}

const pages: PageMeta[] = [
  {
    routePath: '/',
    title: 'Spiritual Meaning – Dreams, Angel Numbers & Numerology',
    description:
      'Decode your dreams, angel numbers, and divine signs with research-informed guides, free numerology calculators, and the Free 2027 Personal Year Workbook.',
    ogType: 'website',
    ogImage: OG_IMAGES.home,
    schemas: [
      orgSchema(),
      {
        '@type': 'WebSite',
        '@id': `${canonical('/')}#website`,
        name: BRAND_NAME,
        url: canonical('/'),
        publisher: { '@id': `${canonical('/')}#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${canonical('/dream-dictionary/')}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'WebPage',
        name: 'Spiritual Meaning – Dreams, Angel Numbers & Numerology',
        url: canonical('/'),
        primaryImageOfPage: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.home.assetPath),
        isPartOf: { '@id': `${canonical('/')}#website` },
        about: { '@id': `${canonical('/')}#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  },
  {
    routePath: '/calculators/',
    title: 'Free Numerology & Sign Calculators | Spiritual Meaning',
    description:
      'Use four free browser-based reflection tools: 2027 Personal Year & Life Path Calculator, Angel Number Decoder & Sign Logger, Name Numerology, and Compatibility.',
    ogType: 'website',
    ogImage: OG_IMAGES.calculators,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
    ],
    schemas: [
      {
        '@type': 'CollectionPage',
        name: 'Free Numerology & Sign Calculators',
        description:
          'Four free browser-based reflection tools: 2027 Personal Year & Life Path Calculator, Angel Number Decoder & Sign Logger, Name Numerology, and Compatibility.',
        url: canonical('/calculators/'),
        primaryImageOfPage: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.calculators.assetPath),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: CALCULATORS.length,
          itemListElement: CALCULATORS.map((calc, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: calc.title,
            url: canonical(calc.path),
          })),
        },
      },
    ],
  },
  ...CALCULATORS.map<PageMeta>((calc) => ({
    routePath: calc.path,
    title: calc.metaTitle,
    description: calc.metaDescription,
    ogType: 'website',
    ogImage: OG_IMAGES.calculators,
    ogImageAlt: `${calc.title} — Spiritual Meaning`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Calculators', path: '/calculators/' },
      { name: calc.shortTitle, path: calc.path },
    ],
    schemas: [
      {
        '@type': 'WebApplication',
        name: calc.title,
        url: canonical(calc.path),
        image: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.calculators.assetPath),
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        inLanguage: 'en',
        isAccessibleForFree: true,
        description: calc.metaDescription,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: {
          '@type': 'Organization',
          name: BRAND_NAME,
          logo: logoSchema(),
        },
      },
      {
        '@type': 'HowTo',
        name: calc.formulaHeading,
        description: calc.summary,
        totalTime: 'PT1M',
        step: calc.formulaSteps.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          text: step,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: calc.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  })),
  {
    routePath: '/angel-numbers/',
    title: '50 Angel Numbers Library (000–9999) | Spiritual Meaning',
    description:
      'Explore 50 research-informed, AEO-structured angel number guides covering triple digits, quadruple master numbers, mirror clock hours, and compound codes.',
    ogType: 'website',
    ogImage: OG_IMAGES.angelNumbers,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Angel Numbers', path: '/angel-numbers/' },
    ],
    schemas: [
      {
        '@type': 'CollectionPage',
        name: '50 Angel Numbers Library (000–9999)',
        description:
          'Explore 50 research-informed, AEO-structured angel number guides covering triple digits, quadruple master numbers, mirror clock hours, and compound codes.',
        url: canonical('/angel-numbers/'),
        primaryImageOfPage: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.angelNumbers.assetPath),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: ANGEL_NUMBERS.length,
          itemListElement: ANGEL_NUMBERS.map((a, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `Angel Number ${a.number}: ${a.title}`,
            url: canonical(`/angel-numbers/${a.slug}/`),
          })),
        },
      },
    ],
  },
  ...ANGEL_NUMBERS.map<PageMeta>((entry) => ({
    routePath: `/angel-numbers/${entry.slug}/`,
    title: entry.metaTitle,
    description: entry.metaDescription,
    ogType: 'article',
    ogImage: OG_IMAGES.angelNumbers,
    ogImageAlt: `Angel Number ${entry.number} Meaning — ${entry.title}`,
    publishedTime: PUBLISHED_DATE,
    modifiedTime: entry.lastReviewed,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Angel Numbers', path: '/angel-numbers/' },
      { name: `${entry.number} Meaning`, path: `/angel-numbers/${entry.slug}/` },
    ],
    schemas: [
      {
        '@type': 'Article',
        headline: `Angel Number ${entry.number} Meaning: ${entry.title}`,
        description: entry.metaDescription,
        image: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.angelNumbers.assetPath),
        datePublished: PUBLISHED_DATE,
        dateModified: entry.lastReviewed,
        articleSection: entry.category,
        keywords: entry.keywords.join(', '),
        inLanguage: 'en',
        author: { '@type': 'Organization', name: BRAND_NAME, url: canonical('/about/') },
        publisher: { '@type': 'Organization', name: BRAND_NAME, logo: logoSchema() },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical(`/angel-numbers/${entry.slug}/`) },
      },
      {
        '@type': 'FAQPage',
        mainEntity: entry.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  })),
  {
    routePath: '/dream-dictionary/',
    title: 'Dream Dictionary – 50 Research-Informed Guides | Spiritual Meaning',
    description:
      'Search 50 in-depth, AEO-structured dream symbol guides blending REM sleep psychology, cultural history, emotional contexts, scenario variations, and morning prompts.',
    ogType: 'website',
    ogImage: OG_IMAGES.dreamDictionary,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Dream Dictionary', path: '/dream-dictionary/' },
    ],
    schemas: [
      {
        '@type': 'CollectionPage',
        name: 'Dream Dictionary – 50 Research-Informed Guides',
        description:
          'Search 50 in-depth, AEO-structured dream symbol guides blending REM sleep psychology, cultural history, emotional contexts, scenario variations, and morning prompts.',
        url: canonical('/dream-dictionary/'),
        primaryImageOfPage: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.dreamDictionary.assetPath),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: DREAM_SYMBOLS.length,
          itemListElement: DREAM_SYMBOLS.map((d, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${d.symbol} Dream Meaning`,
            url: canonical(`/dream-dictionary/${d.slug}/`),
          })),
        },
      },
    ],
  },
  ...DREAM_SYMBOLS.map<PageMeta>((d) => ({
    routePath: `/dream-dictionary/${d.slug}/`,
    title: d.metaTitle,
    description: d.metaDescription,
    ogType: 'article',
    ogImage: OG_IMAGES.dreamDictionary,
    ogImageAlt: `${d.symbol} Dream Meaning — Psychology & Symbolism`,
    publishedTime: PUBLISHED_DATE,
    modifiedTime: d.lastReviewed,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Dream Dictionary', path: '/dream-dictionary/' },
      { name: `${d.symbol} Dream Meaning`, path: `/dream-dictionary/${d.slug}/` },
    ],
    schemas: [
      {
        '@type': 'Article',
        headline: `${d.symbol} Dream Meaning: Psychology, Symbolism & Scenarios`,
        description: d.metaDescription,
        image: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.dreamDictionary.assetPath),
        datePublished: PUBLISHED_DATE,
        dateModified: d.lastReviewed,
        articleSection: d.category,
        inLanguage: 'en',
        author: { '@type': 'Organization', name: BRAND_NAME, url: canonical('/about/') },
        publisher: { '@type': 'Organization', name: BRAND_NAME, logo: logoSchema() },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical(`/dream-dictionary/${d.slug}/`) },
      },
      {
        '@type': 'FAQPage',
        mainEntity: d.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  })),
  {
    routePath: '/free-2027-workbook/',
    title: 'Free 2027 Personal Year Numerology Workbook (35-Page PDF) | Spiritual Meaning',
    description:
      'Download our free 35-page fillable and printable 2027 Personal Year Numerology Workbook—covering your 1–9 reading, 12 monthly pages, quarterly check-ins, and sign tracker.',
    ogType: 'website',
    ogImage: OG_IMAGES.workbook,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Free 2027 Workbook', path: '/free-2027-workbook/' },
    ],
    schemas: [
      {
        '@type': 'DigitalDocument',
        name: WORKBOOK_TITLE,
        description: WORKBOOK_SUBTITLE,
        url: canonical('/free-2027-workbook/'),
        image: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.workbook.assetPath),
        isAccessibleForFree: true,
        inLanguage: 'en',
        numberOfPages: 35,
        fileFormat: 'application/pdf',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: canonical('/free-2027-workbook/'),
        },
        publisher: orgSchema(),
      },
    ],
  },
  {
    routePath: '/about/',
    title: 'About & Editorial Methodology | Spiritual Meaning',
    description:
      'Learn how Spiritual Meaning blends psychology, historical context, and grounded symbolism across dreams, angel numbers, and free numerology tools.',
    ogType: 'website',
    ogImage: OG_IMAGES.about,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about/' },
    ],
    schemas: [
      {
        '@type': 'AboutPage',
        name: 'About & Editorial Methodology | Spiritual Meaning',
        description:
          'Learn how Spiritual Meaning blends psychology, historical context, and grounded symbolism across dreams, angel numbers, and free numerology tools.',
        url: canonical('/about/'),
        primaryImageOfPage: toAbsoluteAssetUrl(siteUrl, OG_IMAGES.about.assetPath),
        mainEntity: { '@id': `${canonical('/')}#organization` },
      },
      orgSchema(),
    ],
  },
];

let written = 0;
for (const page of pages) {
  const html = buildHtml(page);
  const relDir = page.routePath.replace(/^\/+|\/+$/g, '');
  const targetPath = relDir ? path.join(distDir, relDir, 'index.html') : path.join(distDir, 'index.html');
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf8');
  written += 1;
}

console.log(`Generated ${written} prerendered Open Graph & Schema.org HTML pages in dist/`);
