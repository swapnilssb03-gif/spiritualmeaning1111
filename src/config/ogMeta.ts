export const DEFAULT_SITE_URL = 'https://spiritualmeaning.info';

export const DEFAULT_LOGO_ASSET = 'assets/aistudio/spiritual-meaning-transparent-logo_fc106dea.png';

export interface OgImageEntry {
  assetPath: string;
  alt: string;
  width: number;
  height: number;
  type: 'image/jpeg' | 'image/png';
}

export const OG_IMAGES = {
  home: {
    assetPath: 'src/assets/images/og_home_editorial_1798807119220.jpg',
    alt: 'Antique brass armillary sphere and carved alabaster crescent moon on dark slate — Spiritual Meaning',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  calculators: {
    assetPath: 'src/assets/images/og_calculators_editorial_1798807120545.jpg',
    alt: 'Antique brass compass, drafting divider, and geometric prism on midnight navy linen — Free Numerology Calculators',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  angelNumbers: {
    assetPath: 'src/assets/images/og_angel_numbers_editorial_1798807120099.jpg',
    alt: 'Antique brass hourglass and balance ring illuminated by morning sunlight — Angel Numbers Library',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  dreamDictionary: {
    assetPath: 'src/assets/images/og_dream_dictionary_editorial_1798807119736.jpg',
    alt: 'Open handmade ivory dream journal with brass pen on natural linen — Dream Dictionary',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  workbook: {
    assetPath: 'src/assets/images/og_workbook_editorial_1798807120587.jpg',
    alt: 'Hardcover midnight navy and antique gold 2027 Personal Year Numerology Workbook on travertine stone',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  about: {
    assetPath: 'src/assets/images/about_sanctuary_desk_1798722155798.jpg',
    alt: 'Quiet pale oak study desk with bound linen journals and morning window light — About Spiritual Meaning',
    width: 1376,
    height: 768,
    type: 'image/jpeg',
  },
  logoFallback: {
    assetPath: DEFAULT_LOGO_ASSET,
    alt: 'Spiritual Meaning official celestial emblem',
    width: 512,
    height: 512,
    type: 'image/png',
  },
} as const satisfies Record<string, OgImageEntry>;

export function toAbsoluteAssetUrl(siteUrl: string, assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const origin = siteUrl.replace(/\/+$/, '');
  const clean = assetPath.replace(/^\/+/, '');
  return `${origin}/${clean}`;
}
