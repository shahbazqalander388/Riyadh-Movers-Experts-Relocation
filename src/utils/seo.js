import {
  DEFAULT_OG_IMAGE,
  getAlternateUrls,
  getCanonicalUrl,
  getDirForLang,
  getOgAlternateLocales,
  getOgLocale,
  toAbsoluteImageUrl,
} from './i18nRouting';
import { buildGraph } from '../seo/schemas';

export function updateSEO({
  title,
  description,
  keywords = '',
  canonicalPath = '/',
  image = DEFAULT_OG_IMAGE,
  lang = 'en',
  schema = null,
  breadcrumbs = null,
  district = null,
  noindex = false,
}) {
  // 1. Document title & HTML lang/dir
  if (title) {
    document.title = title;
  }
  document.documentElement.lang = lang;
  document.documentElement.dir = getDirForLang(lang);

  // 2. Helper to set or create meta tag
  const setMeta = (nameOrProperty, attrName, content) => {
    let el = document.querySelector(`meta[${attrName}="${nameOrProperty}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // Basic Meta
  if (description) {
    setMeta('description', 'name', description);
  }
  if (keywords) {
    setMeta('keywords', 'name', keywords);
  }
  setMeta(
    'robots',
    'name',
    noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  // Geo Tags for Riyadh Local SEO
  setMeta('geo.region', 'name', 'SA-01');
  setMeta('geo.placename', 'name', 'Riyadh');
  setMeta('geo.position', 'name', '24.7480559;46.7766306');
  setMeta('ICBM', 'name', '24.7480559, 46.7766306');

  // Compute Canonical, Hreflang & Absolute Landscape Image URL
  const currentCanonicalUrl = getCanonicalUrl(canonicalPath, lang);
  const alternates = getAlternateUrls(canonicalPath);
  const fullImage = toAbsoluteImageUrl(image || DEFAULT_OG_IMAGE);
  const ogLocale = getOgLocale(lang);
  const ogAltLocales = getOgAlternateLocales(lang);

  // Open Graph
  setMeta('og:title', 'property', title || '');
  setMeta('og:description', 'property', description || '');
  setMeta('og:url', 'property', currentCanonicalUrl);
  setMeta('og:image', 'property', fullImage);
  setMeta('og:image:width', 'property', '1280');
  setMeta('og:image:height', 'property', '720');
  setMeta('og:type', 'property', 'website');
  setMeta('og:site_name', 'property', 'Riyadh Movers Experts');
  setMeta('og:locale', 'property', ogLocale);

  // Replace og:locale:alternate cleanly (supports multiple alternate locales)
  document.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove());
  for (const altLocale of ogAltLocales) {
    const meta = document.createElement('meta');
    meta.setAttribute('property', 'og:locale:alternate');
    meta.setAttribute('content', altLocale);
    document.head.appendChild(meta);
  }

  // Twitter / X
  setMeta('twitter:card', 'name', 'summary_large_image');
  setMeta('twitter:url', 'name', currentCanonicalUrl);
  setMeta('twitter:title', 'name', title || '');
  setMeta('twitter:description', 'name', description || '');
  setMeta('twitter:image', 'name', fullImage);

  // Canonical Link
  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', currentCanonicalUrl);

  // Hreflang alternates (en, ar, ur, x-default)
  const setHreflang = (hreflang, href) => {
    let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  };

  setHreflang('en', alternates.en);
  setHreflang('ar', alternates.ar);
  setHreflang('ur', alternates.ur);
  setHreflang('x-default', alternates['x-default']);

  // Remove stale regional duplicate tags if previously injected
  document
    .querySelectorAll('link[rel="alternate"][hreflang="en-SA"], link[rel="alternate"][hreflang="ar-SA"]')
    .forEach((node) => node.remove());

  // JSON-LD Structured Data
  let scriptEl = document.getElementById('json-ld-schema');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'json-ld-schema';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const finalSchema = buildGraph({
    lang,
    image: fullImage,
    breadcrumbs,
    currentCanonicalUrl,
    extraSchemas: schema ? [schema] : [],
    district,
  });

  scriptEl.textContent = JSON.stringify(finalSchema, null, 2);
}
