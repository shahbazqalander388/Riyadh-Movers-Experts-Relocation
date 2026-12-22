import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { riyadhDistricts } from '../src/data/riyadhDistricts.js';
import { serviceSeoDetails } from '../src/data/serviceSeoData.js';
import { SITE_URL, getAlternateUrls, getCanonicalUrl } from '../src/utils/i18nRouting.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');
const sitemapPath = path.join(publicDir, 'sitemap.xml');

const TODAY = new Date().toISOString().split('T')[0];

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/districts', priority: '0.85', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/process', priority: '0.8', changefreq: 'monthly' },
  { path: '/why-choose-us', priority: '0.8', changefreq: 'monthly' },
  { path: '/testimonials', priority: '0.75', changefreq: 'monthly' },
  { path: '/reviews', priority: '0.75', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.8', changefreq: 'monthly' },
  { path: '/faq', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
];

const serviceSlugs = Object.keys(serviceSeoDetails);
const districtSlugs = riyadhDistricts.map((d) => d.slug);

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

function buildUrlBlock(basePath, priority, changefreq) {
  const alts = getAlternateUrls(basePath);
  const langs = ['en', 'ar', 'ur'];

  return langs
    .map((lang) => {
      const locUrl = getCanonicalUrl(basePath, lang);
      return `  <url>
    <loc>${locUrl}</loc>
    <lastmod>${TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${alts.en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${alts.ar}" />
    <xhtml:link rel="alternate" hreflang="ur" href="${alts.ur}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${alts['x-default']}" />
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>
`;
    })
    .join('');
}

// 1. Static Pages (EN / AR / UR)
xml += '  <!-- Core Static Pages (EN / AR / UR) -->\n';
for (const page of staticPages) {
  xml += buildUrlBlock(page.path, page.priority, page.changefreq);
}

// 2. Service Detail Pages (EN / AR / UR)
xml += '\n  <!-- Core Services Detail Pages (EN / AR / UR) -->\n';
for (const slug of serviceSlugs) {
  xml += buildUrlBlock(`/services/${slug}`, '0.9', 'weekly');
}

// 3. All 18 Riyadh District Landing Pages (EN / AR / UR)
xml += '\n  <!-- Programmatic Riyadh District Landing Pages (18 Districts x 3 Languages) -->\n';
for (const slug of districtSlugs) {
  xml += buildUrlBlock(`/districts/${slug}`, '0.85', 'weekly');
}

xml += '</urlset>\n';

fs.writeFileSync(sitemapPath, xml, 'utf8');

// Also keep dist/sitemap.xml synchronized when run after `vite build`
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
}

const totalUrls = (staticPages.length + serviceSlugs.length + districtSlugs.length) * 3;
console.log(
  `Successfully generated sitemap at ${sitemapPath} with ${totalUrls} URLs (${staticPages.length} static, ${serviceSlugs.length} services, ${districtSlugs.length} districts x 3 languages).`
);
console.log(`Canonical host: ${SITE_URL}`);
