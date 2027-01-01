export function withBase(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const base = import.meta.env?.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanAsset = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanAsset}`;
}

export const SITE_CONFIG = {
  brandName: 'Spiritual Meaning',
  tagline: 'Decode Your Dreams, Angel Numbers & Divine Signs',
  mission:
    "At Spiritual Meaning, we dive deep into the spiritual meanings behind dreams, angel numbers, and divine messages. Whether you're curious about the hidden symbolism in your dreams or seeking guidance from angel numbers, we’re here to decode these signs and help you align with your higher purpose.",
  // Canonical custom domain for SEO, OpenGraph, and structured data.
  siteUrl: (import.meta.env?.VITE_SITE_URL || 'https://spiritualmeaning.info').replace(/\/+$/, ''),
  youtubeUrl: 'https://www.youtube.com/@spiritualmeaning1111/',
  youtubeHandle: '@spiritualmeaning1111',
  instagramUrl: 'https://www.instagram.com/spiritualmeaning1111/',
  facebookUrl: 'https://www.facebook.com/spiritualmeaning1111',
  contactEmail: 'dreamsignals@yahoo.com',
  logoPath: withBase('assets/aistudio/spiritual-meaning-transparent-logo_fc106dea.png'),
  defaultModifiedDate: '2026-12-31',
  defaultPublishedDate: '2026-01-15',
  workbook: {
    title: 'Free 2027 Personal Year Numerology Workbook',
    shortTitle: 'Free 2027 Workbook',
    slug: '/free-2027-workbook/',
    subtitle:
      '2027 adds up to 11. A 35-page fillable and printable reflection workbook to find your number, close 2026, plan all 12 months, and track your signs.',
    // Google Apps Script Web App URL (see google-apps-script/SETUP.md).
    // Set VITE_WORKBOOK_SCRIPT_URL in your environment or paste the /exec URL here.
    formEndpoint: (
      import.meta.env?.VITE_WORKBOOK_SCRIPT_URL ||
      'https://script.google.com/macros/s/AKfycbySyY5Q1KPiMXKofH9hpvkzHR7PygvxWVWdrwuxA1Vnv-fBXqjNrT29w6fo2hT0yyoX/exec'
    ).trim(),
    directPdfUrl: withBase('assets/aistudio/2027-Personal-Year-Numerology-Workbook_2295b551.pdf'),
    pagesEstimate: '35-page fillable PDF',
    format: 'Fillable & Print-Ready PDF (35 pages)',
  },
} as const;
