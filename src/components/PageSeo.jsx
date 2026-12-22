import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { updateSEO } from '../utils/seo';

/**
 * Unified runtime SEO component (`PageSeo.jsx`)
 * React 19 compatible, manages title, meta description/keywords/robots,
 * self-referencing canonical, hreflang (en/ar/ur/x-default), OG/Twitter,
 * and Schema.org JSON-LD @graph.
 */
export default function PageSeo({
  title,
  description,
  keywords,
  image,
  schema,
  breadcrumbs,
  district = null,
  noindex = false,
}) {
  const { lang } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    updateSEO({
      title,
      description,
      keywords,
      canonicalPath: location.pathname,
      image,
      lang,
      schema,
      breadcrumbs,
      district,
      noindex,
    });
  }, [title, description, keywords, location.pathname, image, lang, schema, breadcrumbs, district, noindex]);

  return null;
}
