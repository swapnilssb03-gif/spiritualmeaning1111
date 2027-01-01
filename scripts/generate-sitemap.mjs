import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const siteUrl = (process.env.VITE_SITE_URL || 'https://spiritualmeaning.example').replace(/\/+$/, '');
const lastmod = new Date().toISOString().slice(0, 10);

function extractSlugsFromDir(relativeDir, pattern) {
  const fullDir = path.join(rootDir, relativeDir);
  if (!fs.existsSync(fullDir)) return [];
  const slugs = new Set();
  const files = fs
    .readdirSync(fullDir)
    .filter((f) => /^batch\d+\.ts$/.test(f))
    .sort();
  for (const file of files) {
    const source = fs.readFileSync(path.join(fullDir, file), 'utf8');
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(source)) !== null) {
      if (match[1]) slugs.add(match[1]);
    }
  }
  return Array.from(slugs);
}

const staticRoutes = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/calculators/', changefreq: 'weekly', priority: '0.9' },
  { loc: '/calculators/2027-personal-year-calculator/', changefreq: 'weekly', priority: '0.9' },
  { loc: '/calculators/angel-number-decoder/', changefreq: 'weekly', priority: '0.9' },
  { loc: '/calculators/name-numerology-calculator/', changefreq: 'monthly', priority: '0.8' },
  { loc: '/calculators/life-path-compatibility-calculator/', changefreq: 'monthly', priority: '0.8' },
  { loc: '/angel-numbers/', changefreq: 'weekly', priority: '0.9' },
  { loc: '/dream-dictionary/', changefreq: 'weekly', priority: '0.9' },
  { loc: '/free-2027-workbook/', changefreq: 'monthly', priority: '0.9' },
  { loc: '/videos/', changefreq: 'weekly', priority: '0.8' },
  { loc: '/about/', changefreq: 'monthly', priority: '0.7' },
];

const angelSlugs = extractSlugsFromDir('src/data/angelNumbers', /slug:\s*'([a-z0-9-]+)'/g);
const dreamSlugs = extractSlugsFromDir('src/data/dreamSymbols', /slug:\s*'([a-z0-9-]+)'/g);

const urls = [
  ...staticRoutes,
  ...angelSlugs.map((slug) => ({
    loc: `/angel-numbers/${slug}/`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  ...dreamSlugs.map((slug) => ({
    loc: `/dream-dictionary/${slug}/`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) => `  <url>
    <loc>${siteUrl}${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outPath = path.join(rootDir, 'public', 'sitemap.xml');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, xml, 'utf8');

console.log(
  `Generated sitemap.xml with ${urls.length} URLs (${staticRoutes.length} static, ${angelSlugs.length} angel numbers, ${dreamSlugs.length} dream symbols) at ${outPath}`
);
