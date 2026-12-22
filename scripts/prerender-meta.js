/**
 * Zero-Headless-Browser Static SEO Pre-Rendering Script (`scripts/prerender-meta.js`)
 * Generates route-specific HTML files inside `dist/` for:
 *   - All static routes x 3 languages (EN / AR / UR)
 *   - All service detail pages x 3 languages
 *   - All 18 Riyadh district pages x 3 languages
 *
 * Outputs DUAL files for every non-root route:
 *   dist/<route>/index.html  AND  dist/<route>.html
 * for Vercel `cleanUrls: true` & `trailingSlash: false` (direct 200 OK, no redirect loops).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { seoConfig } from '../src/seo/seoConfig.js';
import {
  buildGraph,
  buildServiceSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from '../src/seo/schemas.js';
import { riyadhDistricts } from '../src/data/riyadhDistricts.js';
import { serviceSeoDetails } from '../src/data/serviceSeoData.js';
import {
  DEFAULT_OG_IMAGE,
  SUPPORTED_LANGS,
  getAlternateUrls,
  getCanonicalUrl,
  getDirForLang,
  getLocalizedPath,
  getOgAlternateLocales,
  getOgLocale,
} from '../src/utils/i18nRouting.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

const baseTemplate = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectHead({
  html,
  lang,
  title,
  description,
  keywords,
  canonicalUrl,
  alternates,
  image,
  jsonLd,
}) {
  const dir = getDirForLang(lang);
  const ogLocale = getOgLocale(lang);
  const ogAltLocales = getOgAlternateLocales(lang);
  const robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let out = html;

  // Update <html lang="..." dir="...">
  out = out.replace(/<html\b[^>]*>/i, `<html lang="${lang}" dir="${dir}">`);

  // Replace <title>
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Strip tags we will replace cleanly so there are zero duplicates
  out = out
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="keywords"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+(?:property|name)="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json"\s+id="json-ld-schema"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  const altLocaleTags = ogAltLocales
    .map((loc) => `    <meta property="og:locale:alternate" content="${loc}" />`)
    .join('\n');

  const injectedBlock = `    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="keywords" content="${escapeHtml(keywords || '')}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="en" href="${alternates.en}" />
    <link rel="alternate" hreflang="ar" href="${alternates.ar}" />
    <link rel="alternate" hreflang="ur" href="${alternates.ur}" />
    <link rel="alternate" hreflang="x-default" href="${alternates['x-default']}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1280" />
    <meta property="og:image:height" content="720" />
    <meta property="og:site_name" content="Riyadh Movers Experts" />
    <meta property="og:locale" content="${ogLocale}" />
${altLocaleTags}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${canonicalUrl}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json" id="json-ld-schema">
${JSON.stringify(jsonLd, null, 2)}
    </script>
`;

  out = out.replace(/<\/head>/i, `${injectedBlock}  </head>`);
  return out;
}

function writeDualRoute(routePath, html) {
  const clean = routePath === '/' ? '' : routePath.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    return;
  }

  // 1. dist/<route>/index.html
  const dirPath = path.join(distDir, clean);
  fs.mkdirSync(dirPath, { recursive: true });
  fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf8');

  // 2. dist/<route>.html (cleanUrls: true, trailingSlash: false)
  const filePath = path.join(distDir, `${clean}.html`);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, html, 'utf8');
}

const staticRoutes = [
  { path: '/', seoKey: 'home', pageType: 'WebPage' },
  { path: '/about', seoKey: 'about', pageType: 'AboutPage', crumb: { en: 'About', ar: 'من نحن', ur: 'ہمارے بارے میں' } },
  { path: '/services', seoKey: 'services', pageType: 'CollectionPage', crumb: { en: 'Services', ar: 'خدماتنا', ur: 'سروسز' } },
  { path: '/districts', seoKey: 'districts', pageType: 'CollectionPage', crumb: { en: 'Riyadh Districts', ar: 'أحياء الرياض', ur: 'ریاض علاقے' } },
  { path: '/gallery', seoKey: 'gallery', pageType: 'ImageGallery', crumb: { en: 'Gallery', ar: 'معرض الأعمال', ur: 'گیلری' } },
  { path: '/faq', seoKey: 'faq', pageType: 'FAQPage', crumb: { en: 'FAQ', ar: 'الأسئلة الشائعة', ur: 'سوالات' } },
  { path: '/contact', seoKey: 'contact', pageType: 'ContactPage', crumb: { en: 'Contact', ar: 'اتصل بنا', ur: 'رابطہ' } },
  { path: '/process', seoKey: 'process', pageType: 'WebPage', crumb: { en: 'Moving Process', ar: 'خطوات النقل', ur: 'موونگ طریقہ کار' } },
  { path: '/why-choose-us', seoKey: 'whyChooseUs', pageType: 'WebPage', crumb: { en: 'Why Choose Us', ar: 'لماذا تختارنا', ur: 'ہمیں کیوں منتخب کریں' } },
  { path: '/testimonials', seoKey: 'testimonials', pageType: 'WebPage', crumb: { en: 'Testimonials', ar: 'آراء العملاء', ur: 'صارفین کے تجربات' } },
  { path: '/reviews', seoKey: 'reviews', pageType: 'WebPage', crumb: { en: 'Reviews', ar: 'تقييمات الخدمة', ur: 'ریویوز' } },
];

const HOME_LABEL = { en: 'Home', ar: 'الرئيسية', ur: 'ہوم' };
let count = 0;

// 1. Pre-render all static routes x 3 languages
for (const route of staticRoutes) {
  for (const lang of SUPPORTED_LANGS) {
    const localizedRoute = getLocalizedPath(route.path, lang);
    const canonicalUrl = getCanonicalUrl(route.path, lang);
    const alternates = getAlternateUrls(route.path);
    const meta = seoConfig[route.seoKey]?.[lang] || seoConfig[route.seoKey].en;

    const breadcrumbs =
      route.path === '/'
        ? null
        : [
            { name: HOME_LABEL[lang], url: getLocalizedPath('/', lang) },
            { name: route.crumb[lang], url: localizedRoute },
          ];

    const extraSchemas = [
      buildWebPageSchema({
        type: route.pageType === 'FAQPage' ? 'WebPage' : route.pageType,
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
        lang,
      }),
    ];

    const jsonLd = buildGraph({
      lang,
      image: DEFAULT_OG_IMAGE,
      breadcrumbs,
      currentCanonicalUrl: canonicalUrl,
      extraSchemas,
    });

    const html = injectHead({
      html: baseTemplate,
      lang,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      canonicalUrl,
      alternates,
      image: DEFAULT_OG_IMAGE,
      jsonLd,
    });

    writeDualRoute(localizedRoute, html);
    count += 1;
  }
}

// 2. Pre-render all service detail pages x 3 languages
for (const [slug, srv] of Object.entries(serviceSeoDetails)) {
  const basePath = `/services/${slug}`;
  for (const lang of SUPPORTED_LANGS) {
    const localizedRoute = getLocalizedPath(basePath, lang);
    const canonicalUrl = getCanonicalUrl(basePath, lang);
    const alternates = getAlternateUrls(basePath);

    const title = srv.seoTitle[lang] || `${srv.h1.en} | Riyadh Movers Experts`;
    const description = srv.seoDescription[lang] || srv.seoDescription.en;
    const keywords = (srv.relatedKeywords[lang] || srv.relatedKeywords.en || []).join(', ');
    const h1 = srv.h1[lang] || srv.h1.en;

    const breadcrumbs = [
      { name: HOME_LABEL[lang], url: getLocalizedPath('/', lang) },
      { name: lang === 'ar' ? 'خدماتنا' : lang === 'ur' ? 'سروسز' : 'Services', url: getLocalizedPath('/services', lang) },
      { name: h1, url: localizedRoute },
    ];

    const extraSchemas = [
      buildServiceSchema({
        name: h1,
        description,
        url: canonicalUrl,
        serviceType: srv.primaryKeyword[lang] || srv.primaryKeyword.en,
      }),
    ];

    const jsonLd = buildGraph({
      lang,
      image: DEFAULT_OG_IMAGE,
      breadcrumbs,
      currentCanonicalUrl: canonicalUrl,
      extraSchemas,
    });

    const html = injectHead({
      html: baseTemplate,
      lang,
      title,
      description,
      keywords,
      canonicalUrl,
      alternates,
      image: DEFAULT_OG_IMAGE,
      jsonLd,
    });

    writeDualRoute(localizedRoute, html);
    count += 1;
  }
}

// 3. Pre-render all 18 Riyadh district pages x 3 languages
for (const district of riyadhDistricts) {
  const basePath = `/districts/${district.slug}`;
  for (const lang of SUPPORTED_LANGS) {
    const localizedRoute = getLocalizedPath(basePath, lang);
    const canonicalUrl = getCanonicalUrl(basePath, lang);
    const alternates = getAlternateUrls(basePath);

    const title = district.seoTitle[lang] || district.seoTitle.en;
    const description = district.seoDescription[lang] || district.seoDescription.en;
    const keywords = district.keywords?.[lang] || district.keywords?.en || '';
    const dName = district.name[lang] || district.name.en;

    const breadcrumbs = [
      { name: HOME_LABEL[lang], url: getLocalizedPath('/', lang) },
      { name: lang === 'ar' ? 'أحياء الرياض' : lang === 'ur' ? 'ریاض علاقے' : 'Riyadh Districts', url: getLocalizedPath('/districts', lang) },
      { name: dName, url: localizedRoute },
    ];

    const faqItems = (district.faqs || []).map((f) => ({
      q: lang === 'ar' ? f.qAr : lang === 'ur' ? f.qUr || f.qEn : f.qEn,
      a: lang === 'ar' ? f.aAr : lang === 'ur' ? f.aUr || f.aEn : f.aEn,
    }));

    const extraSchemas = [
      buildServiceSchema({
        name: district.h1[lang] || district.h1.en,
        description,
        url: canonicalUrl,
        areaName: district.fullName[lang] || district.fullName.en,
      }),
      buildFaqSchema(faqItems, canonicalUrl),
    ];

    const jsonLd = buildGraph({
      lang,
      image: DEFAULT_OG_IMAGE,
      breadcrumbs,
      currentCanonicalUrl: canonicalUrl,
      extraSchemas,
      district,
    });

    const html = injectHead({
      html: baseTemplate,
      lang,
      title,
      description,
      keywords,
      canonicalUrl,
      alternates,
      image: DEFAULT_OG_IMAGE,
      jsonLd,
    });

    writeDualRoute(localizedRoute, html);
    count += 1;
  }
}

console.log(`Successfully pre-rendered ${count} localized routes (dual index.html + .html outputs) in dist/.`);
