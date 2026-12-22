/**
 * Centralized JSON-LD Structured Data Builders (Schema.org)
 * Uses EXACT verified business details. Never fabricates AggregateRating or fake reviews.
 */

import { SITE_URL, DEFAULT_OG_IMAGE, DEFAULT_LOGO_URL } from '../utils/i18nRouting.js';
import { ADDITIONAL_RIYADH_AREA_NAMES } from '../data/riyadhAllNeighborhoods.js';

export const BUSINESS = {
  nameEn: 'Riyadh Movers Experts',
  nameAr: 'شركة خبراء نقل وتغليف الأثاث بالرياض',
  nameUr: 'ریاض موورز ایکسپرٹس',
  url: `${SITE_URL}/`,
  logo: DEFAULT_LOGO_URL,
  image: DEFAULT_OG_IMAGE,
  telephone: '+966538946426',
  email: 'Khankeratmat453@gmail.com',
  streetAddress: 'King Fahd Road, Riyadh',
  addressLocality: 'Riyadh',
  addressRegion: 'Riyadh Province',
  postalCode: '11564',
  addressCountry: 'SA',
  latitude: 24.7480559,
  longitude: 46.7766306,
  mapsUrl: 'https://www.google.com/maps?q=24.7480559,46.7766306',
  currency: 'SAR',
  priceRange: '$$',
  paymentAccepted: 'Cash, Bank Transfer, Mada, Visa, Mastercard',
  sameAs: [
    'https://www.facebook.com/share/1TV6ov4Yyk/',
    'https://www.tiktok.com/@riyadhmoversandpacker?_r=1&_t=ZS-99Z7WRU1jM7',
    'https://www.instagram.com/kiramatshakir?stkn=MW9yMXNwbWQ4cTVreQ==',
    'https://www.google.com/maps?q=24.7480559,46.7766306',
  ],
};

export const ALL_DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const OPENING_HOURS_24_7 = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ALL_DAYS,
  opens: '00:00',
  closes: '23:59',
};

export const SERVICE_TYPE_KEYWORDS = [
  'House Moving Services',
  'Residential Relocation',
  'Office Moving Services',
  'Furniture Dismantling and Assembly',
  'Multi-layer Bubble Wrap Packing',
  'Villa Moving Services',
  'Apartment Moving',
  'Dina Moving Trucks',
  'Commercial Relocation Services',
  'Fragile Item & Chandelier Packing',
  'IKEA Bedroom Furniture Assembly',
  'Storage & Moving Logistics',
  'نقل عفش بالرياض',
  'دينا نقل عفش بالرياض',
  'شركة نقل اثاث بالرياض',
  'فك وتركيب غرف نوم بالرياض',
  'تغليف اثاث بابلز وكرتون',
  'نقل فلل وقصور بالرياض',
  'نقل مكاتب وشركات بالرياض',
  'شاحنات دينا مجهزة 24 ساعة',
  'نقل شقق سكنية بالرياض',
  'عمالة نقل عفش مدربة',
];

export const RIYADH_AREAS_SERVED = [
  { '@type': 'City', name: 'Riyadh', sameAs: 'https://en.wikipedia.org/wiki/Riyadh' },
  { '@type': 'AdministrativeArea', name: 'Al Malqa' },
  { '@type': 'AdministrativeArea', name: 'Al Yasmin' },
  { '@type': 'AdministrativeArea', name: 'Al Narjis' },
  { '@type': 'AdministrativeArea', name: 'Al Sahafa' },
  { '@type': 'AdministrativeArea', name: 'Hittin' },
  { '@type': 'AdministrativeArea', name: 'Al Aqiq' },
  { '@type': 'AdministrativeArea', name: 'Al Rawdah' },
  { '@type': 'AdministrativeArea', name: 'Al Yarmouk' },
  { '@type': 'AdministrativeArea', name: 'Al Munsiyah' },
  { '@type': 'AdministrativeArea', name: 'Qurtubah' },
  { '@type': 'AdministrativeArea', name: 'Al Hamra' },
  { '@type': 'AdministrativeArea', name: 'Al Olaya' },
  { '@type': 'AdministrativeArea', name: 'Al Sulaimaniyah' },
  { '@type': 'AdministrativeArea', name: 'Al Malaz' },
  { '@type': 'AdministrativeArea', name: 'Al Nakheel' },
  { '@type': 'AdministrativeArea', name: 'Dhahrat Laban' },
  { '@type': 'AdministrativeArea', name: 'Al Shifa' },
  { '@type': 'AdministrativeArea', name: 'Al Aziziyah' },
  ...ADDITIONAL_RIYADH_AREA_NAMES.map((name) => ({
    '@type': 'AdministrativeArea',
    name,
  })),
];

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: BUSINESS.url,
    name: BUSINESS.nameEn,
    alternateName: [
      BUSINESS.nameAr,
      'خبراء نقل وتغليف الأثاث بالرياض',
      'Riyadh Movers & Packers',
      BUSINESS.nameUr,
    ],
    description:
      'Professional movers, packers, furniture dismantling and relocation services across Riyadh, Saudi Arabia.',
    inLanguage: ['en', 'ar', 'ur'],
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/services?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.nameEn,
    alternateName: BUSINESS.nameAr,
    url: BUSINESS.url,
    logo: BUSINESS.logo,
    email: BUSINESS.email,
    sameAs: BUSINESS.sameAs,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.telephone,
        contactType: 'customer service',
        areaServed: 'SA',
        availableLanguage: ['English', 'Arabic', 'Urdu'],
        hoursAvailable: OPENING_HOURS_24_7,
      },
    ],
  };
}

export function buildMovingCompanySchema({ lang = 'en', image = BUSINESS.image, district = null } = {}) {
  const isAr = lang === 'ar';
  const isUr = lang === 'ur';
  const name = isAr ? BUSINESS.nameAr : isUr ? `${BUSINESS.nameEn} | ${BUSINESS.nameUr}` : BUSINESS.nameEn;
  const alternateName = isAr ? BUSINESS.nameEn : BUSINESS.nameAr;

  const base = {
    '@type': 'MovingCompany',
    '@id': district
      ? `${SITE_URL}/districts/${district.slug}#movingcompany`
      : `${SITE_URL}/#movingcompany`,
    name: district
      ? `${name} — ${district.name?.[lang] || district.name?.en}`
      : name,
    alternateName,
    url: district ? `${SITE_URL}/districts/${district.slug}` : BUSINESS.url,
    logo: BUSINESS.logo,
    image: image || BUSINESS.image,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: BUSINESS.currency,
    paymentAccepted: BUSINESS.paymentAccepted,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: district?.postalCode || BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: district?.coordinates?.lat ?? BUSINESS.latitude,
      longitude: district?.coordinates?.lng ?? BUSINESS.longitude,
    },
    hasMap: district?.coordinates
      ? `https://www.google.com/maps?q=${district.coordinates.lat},${district.coordinates.lng}`
      : BUSINESS.mapsUrl,
    openingHours: 'Mo-Su 00:00-23:59',
    openingHoursSpecification: [OPENING_HOURS_24_7],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS.telephone,
        contactType: 'customer service',
        areaServed: 'SA',
        availableLanguage: ['English', 'Arabic', 'Urdu'],
        hoursAvailable: OPENING_HOURS_24_7,
      },
    ],
    areaServed: district
      ? [
          {
            '@type': 'AdministrativeArea',
            name: district.fullName?.[lang] || district.fullName?.en || district.name?.en,
            geo: {
              '@type': 'GeoCoordinates',
              latitude: district.coordinates?.lat ?? BUSINESS.latitude,
              longitude: district.coordinates?.lng ?? BUSINESS.longitude,
            },
          },
          { '@type': 'City', name: 'Riyadh', sameAs: 'https://en.wikipedia.org/wiki/Riyadh' },
        ]
      : RIYADH_AREAS_SERVED,
    serviceType: SERVICE_TYPE_KEYWORDS,
    sameAs: BUSINESS.sameAs,
  };

  if (!district) {
    base.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Relocation & Moving Services in Riyadh',
      itemListElement: [
        {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'SAR',
          itemOffered: {
            '@type': 'Service',
            name: 'House & Villa Moving Services',
            url: `${SITE_URL}/services/house-moving`,
            description:
              'Complete residential relocation with enclosed Dina trucks and room-by-room setup.',
          },
        },
        {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'SAR',
          itemOffered: {
            '@type': 'Service',
            name: 'Furniture Dismantling & Assembly',
            url: `${SITE_URL}/services/furniture-moving`,
            description:
              'Certified carpenters for IKEA, Italian, and custom bedroom sets and kitchens.',
          },
        },
        {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'SAR',
          itemOffered: {
            '@type': 'Service',
            name: 'Multi-layer Bubble Wrap & Packing',
            url: `${SITE_URL}/services/packing-and-moving`,
            description:
              'Protective air bubble wrap, heavy-duty cartons, and stretch film for fragile items.',
          },
        },
        {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'SAR',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial & Office Relocation',
            url: `${SITE_URL}/services/office-moving`,
            description:
              'After-hours and weekend office shifting with minimal business downtime.',
          },
        },
        {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'SAR',
          itemOffered: {
            '@type': 'Service',
            name: 'Fast Dina Moving Trucks Dispatch',
            url: `${SITE_URL}/services/local-moving`,
            description:
              'Enclosed, padded Dina trucks dispatched across all Riyadh districts within 20-30 minutes.',
          },
        },
      ],
    };
  }

  return base;
}

export function buildBreadcrumbSchema(breadcrumbs, currentCanonicalUrl) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${currentCanonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((bc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: bc.name,
      item: bc.url.startsWith('http') ? bc.url : `${SITE_URL}${bc.url}`,
    })),
  };
}

export function buildFaqSchema(faqItems, canonicalUrl) {
  if (!faqItems || faqItems.length === 0) return null;
  return {
    '@type': 'FAQPage',
    ...(canonicalUrl ? { '@id': `${canonicalUrl}#faq` } : {}),
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question || item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer || item.a,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  url,
  serviceType,
  areaName = 'Riyadh, Saudi Arabia',
}) {
  return {
    '@type': 'Service',
    ...(url ? { '@id': `${url}#service`, url } : {}),
    name,
    description,
    serviceType: serviceType || name,
    provider: {
      '@type': 'MovingCompany',
      '@id': `${SITE_URL}/#movingcompany`,
      name: BUSINESS.nameEn,
      telephone: BUSINESS.telephone,
    },
    areaServed: areaName,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'SAR',
      availability: 'https://schema.org/InStock',
      url: url || BUSINESS.url,
    },
  };
}

export function buildWebPageSchema({
  type = 'WebPage',
  name,
  description,
  url,
  lang = 'en',
}) {
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#movingcompany` },
  };
}

export function buildGraph({
  lang = 'en',
  image = BUSINESS.image,
  breadcrumbs = null,
  currentCanonicalUrl = BUSINESS.url,
  extraSchemas = [],
  district = null,
}) {
  const graph = [
    buildWebSiteSchema(),
    buildOrganizationSchema(),
    buildMovingCompanySchema({ lang, image, district }),
  ];

  const bcSchema = buildBreadcrumbSchema(breadcrumbs, currentCanonicalUrl);
  if (bcSchema) graph.push(bcSchema);

  const sanitize = (node) => {
    if (!node || typeof node !== 'object') return node;
    const clean = { ...node };
    delete clean['@context'];
    return clean;
  };

  for (const s of extraSchemas) {
    if (!s) continue;
    if (Array.isArray(s)) {
      graph.push(...s.filter(Boolean).map(sanitize));
    } else {
      graph.push(sanitize(s));
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
