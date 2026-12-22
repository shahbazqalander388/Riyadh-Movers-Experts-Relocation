/**
 * Centralized Multilingual Routing & Canonical URL Helpers (EN / AR / UR)
 * Default language (English) has NO URL prefix to preserve all existing indexed URLs.
 */

export const SITE_URL = 'https://www.riyadhmoversexperts.com';
export const DEFAULT_LANG = 'en';
export const SUPPORTED_LANGS = ['en', 'ar', 'ur'];
export const RTL_LANGS = ['ar', 'ur'];

export const OG_LOCALES = {
  en: 'en_US',
  ar: 'ar_SA',
  ur: 'ur_PK',
};

export const HREFLANG_MAP = {
  en: 'en',
  ar: 'ar',
  ur: 'ur',
};

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/gallery/gallery-2.jpg`;
export const DEFAULT_LOGO_URL = `${SITE_URL}/images/logo.jpg`;

/**
 * Determine active language code from a URL pathname.
 */
export function getLangFromPath(pathname = '/') {
  const clean = normalizePath(pathname);
  if (clean === '/ar' || clean.startsWith('/ar/')) return 'ar';
  if (clean === '/ur' || clean.startsWith('/ur/')) return 'ur';
  return 'en';
}

/**
 * True if language uses RTL text direction.
 */
export function isRtlLang(lang = 'en') {
  return RTL_LANGS.includes(lang);
}

/**
 * Returns 'rtl' for AR/UR and 'ltr' for EN.
 */
export function getDirForLang(lang = 'en') {
  return isRtlLang(lang) ? 'rtl' : 'ltr';
}

/**
 * Normalize pathname: ensure leading slash, strip trailing slash (except root '/').
 */
export function normalizePath(pathname = '/') {
  if (!pathname) return '/';
  const withLead = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutTrail = withLead.length > 1 ? withLead.replace(/\/+$/, '') : withLead;
  return withoutTrail || '/';
}

/**
 * Remove any /ar or /ur prefix to obtain the bare canonical English path.
 */
export function stripLangPrefix(pathname = '/') {
  const clean = normalizePath(pathname);
  if (clean === '/ar' || clean === '/ur') return '/';
  if (clean.startsWith('/ar/')) return clean.slice(3) || '/';
  if (clean.startsWith('/ur/')) return clean.slice(3) || '/';
  return clean;
}

/**
 * Build a localized internal route path for a given base path and target language.
 * Examples:
 *   getLocalizedPath('/about', 'en') => '/about'
 *   getLocalizedPath('/about', 'ar') => '/ar/about'
 *   getLocalizedPath('/about', 'ur') => '/ur/about'
 *   getLocalizedPath('/', 'en')      => '/'
 *   getLocalizedPath('/', 'ar')      => '/ar'
 *   getLocalizedPath('/', 'ur')      => '/ur'
 */
export function getLocalizedPath(path = '/', targetLang = DEFAULT_LANG) {
  const basePath = stripLangPrefix(path);
  if (targetLang === 'ar') {
    return basePath === '/' ? '/ar' : `/ar${basePath}`;
  }
  if (targetLang === 'ur') {
    return basePath === '/' ? '/ur' : `/ur${basePath}`;
  }
  return basePath;
}

/**
 * Build absolute canonical URL for a given path and language.
 */
export function getCanonicalUrl(pathname = '/', lang = null) {
  const resolvedLang = lang || getLangFromPath(pathname);
  const localizedPath = getLocalizedPath(pathname, resolvedLang);
  return localizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${localizedPath}`;
}

/**
 * Build hreflang alternate URL dictionary for any pathname.
 */
export function getAlternateUrls(pathname = '/') {
  const basePath = stripLangPrefix(pathname);
  const en = getCanonicalUrl(basePath, 'en');
  const ar = getCanonicalUrl(basePath, 'ar');
  const ur = getCanonicalUrl(basePath, 'ur');
  return {
    en,
    ar,
    ur,
    'x-default': en,
  };
}

/**
 * Returns Open Graph primary locale for the active language.
 */
export function getOgLocale(lang = 'en') {
  return OG_LOCALES[lang] || OG_LOCALES.en;
}

/**
 * Returns Open Graph alternate locales (all supported locales except active).
 */
export function getOgAlternateLocales(lang = 'en') {
  return SUPPORTED_LANGS.filter((code) => code !== lang).map((code) => OG_LOCALES[code]);
}

/**
 * Converts a relative image path to an absolute URL using SITE_URL.
 */
export function toAbsoluteImageUrl(imagePath) {
  if (!imagePath) return DEFAULT_OG_IMAGE;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  const normalized = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `${SITE_URL}${normalized}`;
}
