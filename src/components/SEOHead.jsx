import PageSeo from './PageSeo';

/**
 * Backwards-compatible wrapper around PageSeo so all existing imports keep working.
 */
export default function SEOHead(props) {
  return <PageSeo {...props} />;
}
