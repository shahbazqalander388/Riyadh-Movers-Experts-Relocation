/**
 * Comprehensive Riyadh Districts Local SEO Configuration
 * Additive expansion covering all 72 major Riyadh neighborhoods across 5 zones.
 * Preserves existing 10 dedicated district landing pages while adding full regional
 * coverage and structured local keyword variations without creating doorway pages.
 */

export const RIYADH_ZONES = [
  {
    id: 'north',
    name: { en: 'North Riyadh', ar: 'شمال الرياض' },
    heading: {
      en: 'Movers & Packing Services in North Riyadh',
      ar: 'شركة نقل عفش وتغليف الأثاث في شمال الرياض',
    },
    description: {
      en: 'Dedicated residential moving, villa relocation, bedroom carpentry, and bubble wrap packing across all 16 North Riyadh neighborhoods via King Salman Road, Anas Ibn Malik Road, and Northern Ring Road.',
      ar: 'خدمات نقل الفلل والمنازل وفك وتركيب غرف النوم وتغليف الأثاث بالبابلز في كافة أحياء شمال الرياض البالغ عددها 16 حياً عبر طريق الملك سلمان وطريق أنس بن مالك والدائري الشمالي.',
    },
  },
  {
    id: 'south',
    name: { en: 'South Riyadh', ar: 'جنوب الرياض' },
    heading: {
      en: 'Movers & Packing Services in South Riyadh',
      ar: 'شركة نقل عفش وتغليف الأثاث في جنوب الرياض',
    },
    description: {
      en: 'Reliable house movers, furniture transport, and enclosed Dina truck dispatch serving all 12 South Riyadh neighborhoods with fast, affordable residential moving and packing services.',
      ar: 'دينا نقل عفش سريعة وخدمات نقل المنازل والأثاث وتغليف الكراتين والبابلز في جميع أحياء جنوب الرياض الـ 12 بأسعار مناسبة وعمالة مدربة.',
    },
  },
  {
    id: 'east',
    name: { en: 'East Riyadh', ar: 'شرق الرياض' },
    heading: {
      en: 'Movers & Packing Services in East Riyadh',
      ar: 'شركة نقل عفش وتغليف الأثاث في شرق الرياض',
    },
    description: {
      en: 'Professional moving company coverage for family villas, apartments, and offices across all 16 East Riyadh neighborhoods near Khurais Road, Eastern Ring Road, and King Abdullah Road.',
      ar: 'تغطية شاملة لنقل أثاث الفلل والشقق والمكاتب في جميع أحياء شرق الرياض الـ 16 بالقرب من طريق خريص والدائري الشرقي وطريق الملك عبدالله.',
    },
  },
  {
    id: 'west',
    name: { en: 'West Riyadh', ar: 'غرب الرياض' },
    heading: {
      en: 'Movers & Packing Services in West Riyadh',
      ar: 'شركة نقل عفش وتغليف الأثاث في غرب الرياض',
    },
    description: {
      en: 'Safe furniture movers, careful multi-layer packing, and experienced carpentry teams serving all 12 West Riyadh neighborhoods including Dhahrat Laban, Tuwaiq, Irqah, and Al Suwaidi.',
      ar: 'نقل أثاث آمن وفك وتركيب احترافي وتغليف متعدد الطبقات في جميع أحياء غرب الرياض الـ 12 بما فيها ظهرة لبن وطويق وعرقة والسويدي.',
    },
  },
  {
    id: 'central',
    name: { en: 'Central Riyadh', ar: 'وسط الرياض' },
    heading: {
      en: 'Movers & Packing Services in Central Riyadh',
      ar: 'شركة نقل عفش وتغليف الأثاث في وسط الرياض',
    },
    description: {
      en: '24/7 apartment moving, residential relocation, and commercial office shifting across all 16 Central Riyadh neighborhoods surrounding King Fahd Road, Al Olaya, Al Malaz, and Al Sulimaniyah.',
      ar: 'خدمات نقل الشقق السكنية والمنازل والمكاتب والشركات على مدار 24 ساعة في كافة أحياء وسط الرياض الـ 16 المحيطة بطريق الملك فهد والعليا والملز والسليمانية.',
    },
  },
];

const KEYWORD_VARIATION_BUILDERS = [
  { key: 'movers', build: (name) => `Movers in ${name} Riyadh` },
  { key: 'movingCompany', build: (name) => `Moving Company in ${name} Riyadh` },
  { key: 'furnitureMovers', build: (name) => `Furniture Movers in ${name} Riyadh` },
  { key: 'houseMovers', build: (name) => `House Movers in ${name} Riyadh` },
  { key: 'villaMovers', build: (name) => `Villa Movers in ${name} Riyadh` },
  { key: 'packingServices', build: (name) => `Packing Services in ${name} Riyadh` },
  { key: 'furniturePacking', build: (name) => `Furniture Packing in ${name} Riyadh` },
  { key: 'residentialMoving', build: (name) => `Residential Moving Services in ${name} Riyadh` },
  { key: 'professionalMovers', build: (name) => `Professional Movers in ${name} Riyadh` },
  { key: 'bestMovingCompany', build: (name) => `Best Moving Company in ${name} Riyadh` },
];

export function generateDistrictKeywords(districtNameEn) {
  return KEYWORD_VARIATION_BUILDERS.map((item) => item.build(districtNameEn));
}

export function generateDistrictKeywordMap(districtNameEn) {
  return KEYWORD_VARIATION_BUILDERS.reduce((acc, item) => {
    acc[item.key] = item.build(districtNameEn);
    return acc;
  }, {});
}

const RAW_RIYADH_DISTRICTS = [
  // North Riyadh (16)
  { slug: 'al-malqa', nameEn: 'Al Malqa', nameAr: 'الملقا', zoneId: 'north', existingSlug: 'al-malqa' },
  { slug: 'al-narjis', nameEn: 'Al Narjis', nameAr: 'النرجس', zoneId: 'north', existingSlug: 'al-narjis' },
  { slug: 'al-yasmin', nameEn: 'Al Yasmin', nameAr: 'الياسمين', zoneId: 'north', existingSlug: 'al-yasmin' },
  { slug: 'al-aqiq', nameEn: 'Al Aqiq', nameAr: 'العقيق', zoneId: 'north', existingSlug: 'al-aqiq' },
  { slug: 'al-sahafa', nameEn: 'Al Sahafa', nameAr: 'الصحافة', zoneId: 'north', existingSlug: 'al-sahafa' },
  { slug: 'al-arid', nameEn: 'Al Arid', nameAr: 'العارض', zoneId: 'north', existingSlug: null },
  { slug: 'al-rabie', nameEn: 'Al Rabie', nameAr: 'الربيع', zoneId: 'north', existingSlug: null },
  { slug: 'al-nada', nameEn: 'Al Nada', nameAr: 'الندى', zoneId: 'north', existingSlug: null },
  { slug: 'al-wadi', nameEn: 'Al Wadi', nameAr: 'الوادي', zoneId: 'north', existingSlug: null },
  { slug: 'al-nafal', nameEn: 'Al Nafal', nameAr: 'النفل', zoneId: 'north', existingSlug: null },
  { slug: 'al-ghadeer', nameEn: 'Al Ghadeer', nameAr: 'الغدير', zoneId: 'north', existingSlug: null },
  { slug: 'al-falah', nameEn: 'Al Falah', nameAr: 'الفلاح', zoneId: 'north', existingSlug: null },
  { slug: 'hittin', nameEn: 'Hittin', nameAr: 'حطين', zoneId: 'north', existingSlug: 'hittin' },
  { slug: 'al-qairawan', nameEn: 'Al Qairawan', nameAr: 'القيروان', zoneId: 'north', existingSlug: null },
  { slug: 'al-khair', nameEn: 'Al Khair', nameAr: 'الخير', zoneId: 'north', existingSlug: null },
  { slug: 'banban', nameEn: 'Banban', nameAr: 'بنبان', zoneId: 'north', existingSlug: null },

  // South Riyadh (12)
  { slug: 'al-shifa', nameEn: 'Al Shifa', nameAr: 'الشفا', zoneId: 'south', existingSlug: null },
  { slug: 'badr', nameEn: 'Badr', nameAr: 'بدر', zoneId: 'south', existingSlug: null },
  { slug: 'al-aziziyah', nameEn: 'Al Aziziyah', nameAr: 'العزيزية', zoneId: 'south', existingSlug: null },
  { slug: 'al-dar-al-baida', nameEn: 'Al Dar Al Baida', nameAr: 'الدار البيضاء', zoneId: 'south', existingSlug: null },
  { slug: 'al-mansouriyah', nameEn: 'Al Mansouriyah', nameAr: 'المنصورية', zoneId: 'south', existingSlug: null },
  { slug: 'okaz', nameEn: 'Okaz', nameAr: 'عكاظ', zoneId: 'south', existingSlug: null },
  { slug: 'uhud', nameEn: 'Uhud', nameAr: 'أحد', zoneId: 'south', existingSlug: null },
  { slug: 'al-marwah', nameEn: 'Al Marwah', nameAr: 'المروة', zoneId: 'south', existingSlug: null },
  { slug: 'al-masani', nameEn: 'Al Masani', nameAr: 'المصانع', zoneId: 'south', existingSlug: null },
  { slug: 'al-hair', nameEn: "Al Ha'ir", nameAr: 'الحائر', zoneId: 'south', existingSlug: null },
  { slug: 'taybah', nameEn: 'Taybah', nameAr: 'طيبة', zoneId: 'south', existingSlug: null },
  { slug: 'uraidh', nameEn: 'Uraidh', nameAr: 'عريض', zoneId: 'south', existingSlug: null },

  // East Riyadh (16)
  { slug: 'al-rawdah', nameEn: 'Al Rawdah', nameAr: 'الروضة', zoneId: 'east', existingSlug: 'al-rawdah' },
  { slug: 'al-hamra', nameEn: 'Al Hamra', nameAr: 'الحمراء', zoneId: 'east', existingSlug: 'al-hamra' },
  { slug: 'qurtubah', nameEn: 'Qurtubah', nameAr: 'قرطبة', zoneId: 'east', existingSlug: null },
  { slug: 'al-yarmuk', nameEn: 'Al Yarmuk', nameAr: 'اليرموك', zoneId: 'east', existingSlug: null },
  { slug: 'al-munsiyah', nameEn: 'Al Munsiyah', nameAr: 'المونسية', zoneId: 'east', existingSlug: null },
  { slug: 'al-rimal', nameEn: 'Al Rimal', nameAr: 'الرمال', zoneId: 'east', existingSlug: null },
  { slug: 'al-qadisiyah', nameEn: 'Al Qadisiyah', nameAr: 'القادسية', zoneId: 'east', existingSlug: null },
  { slug: 'ishbiliyah', nameEn: 'Ishbiliyah', nameAr: 'إشبيليا', zoneId: 'east', existingSlug: null },
  { slug: 'al-khaleej', nameEn: 'Al Khaleej', nameAr: 'الخليج', zoneId: 'east', existingSlug: null },
  { slug: 'al-naseem', nameEn: 'Al Naseem', nameAr: 'النسيم', zoneId: 'east', existingSlug: null },
  { slug: 'al-manar', nameEn: 'Al Manar', nameAr: 'المنار', zoneId: 'east', existingSlug: null },
  { slug: 'al-rayyan', nameEn: 'Al Rayyan', nameAr: 'الريان', zoneId: 'east', existingSlug: null },
  { slug: 'al-salam', nameEn: 'Al Salam', nameAr: 'السلام', zoneId: 'east', existingSlug: null },
  { slug: 'ghirnatah', nameEn: 'Ghirnatah', nameAr: 'غرناطة', zoneId: 'east', existingSlug: null },
  { slug: 'al-andalus', nameEn: 'Al Andalus', nameAr: 'الأندلس', zoneId: 'east', existingSlug: null },
  { slug: 'king-faisal', nameEn: 'King Faisal', nameAr: 'الملك فيصل', zoneId: 'east', existingSlug: null },

  // West Riyadh (12)
  { slug: 'dhahrat-laban', nameEn: 'Dhahrat Laban', nameAr: 'ظهرة لبن', zoneId: 'west', existingSlug: null },
  { slug: 'tuwaiq', nameEn: 'Tuwaiq', nameAr: 'طويق', zoneId: 'west', existingSlug: null },
  { slug: 'al-uraija', nameEn: 'Al Uraija', nameAr: 'العريجاء', zoneId: 'west', existingSlug: null },
  { slug: 'al-suwaidi', nameEn: 'Al Suwaidi', nameAr: 'السويدي', zoneId: 'west', existingSlug: null },
  { slug: 'shubra', nameEn: 'Shubra', nameAr: 'شبرا', zoneId: 'west', existingSlug: null },
  { slug: 'irqah', nameEn: 'Irqah', nameAr: 'عرقة', zoneId: 'west', existingSlug: null },
  { slug: 'al-mahdiyah', nameEn: 'Al Mahdiyah', nameAr: 'المهدية', zoneId: 'west', existingSlug: null },
  { slug: 'al-khuzama', nameEn: 'Al Khuzama', nameAr: 'الخزامى', zoneId: 'west', existingSlug: null },
  { slug: 'al-hada', nameEn: 'Al Hada', nameAr: 'الهدا', zoneId: 'west', existingSlug: null },
  { slug: 'al-badiah', nameEn: 'Al Badiah', nameAr: 'البديعة', zoneId: 'west', existingSlug: null },
  { slug: 'namar', nameEn: 'Namar', nameAr: 'نمار', zoneId: 'west', existingSlug: null },
  { slug: 'dirab', nameEn: 'Dirab', nameAr: 'ديراب', zoneId: 'west', existingSlug: null },

  // Central Riyadh (16)
  { slug: 'al-olaya', nameEn: 'Al Olaya', nameAr: 'العليا', zoneId: 'central', existingSlug: 'al-olaya' },
  { slug: 'al-malaz', nameEn: 'Al Malaz', nameAr: 'الملز', zoneId: 'central', existingSlug: null },
  { slug: 'al-murabba', nameEn: 'Al Murabba', nameAr: 'المربع', zoneId: 'central', existingSlug: null },
  { slug: 'al-batha', nameEn: 'Al Batha', nameAr: 'البطحاء', zoneId: 'central', existingSlug: null },
  { slug: 'al-sulimaniyah', nameEn: 'Al Sulimaniyah', nameAr: 'السليمانية', zoneId: 'central', existingSlug: null },
  { slug: 'al-wurud', nameEn: 'Al Wurud', nameAr: 'الورود', zoneId: 'central', existingSlug: null },
  { slug: 'al-muruj', nameEn: 'Al Muruj', nameAr: 'المروج', zoneId: 'central', existingSlug: null },
  { slug: 'al-mursalat', nameEn: 'Al Mursalat', nameAr: 'المرسلات', zoneId: 'central', existingSlug: null },
  { slug: 'al-mughrizat', nameEn: 'Al Mughrizat', nameAr: 'المغرزات', zoneId: 'central', existingSlug: null },
  { slug: 'al-nakheel', nameEn: 'Al Nakheel', nameAr: 'النخيل', zoneId: 'central', existingSlug: 'al-nakheel' },
  { slug: 'al-muhammadiyah', nameEn: 'Al Muhammadiyah', nameAr: 'المحمدية', zoneId: 'central', existingSlug: null },
  { slug: 'al-rahmaniyah', nameEn: 'Al Rahmaniyah', nameAr: 'الرحمانية', zoneId: 'central', existingSlug: null },
  { slug: 'al-wizarat', nameEn: 'Al Wizarat', nameAr: 'الوزارات', zoneId: 'central', existingSlug: null },
  { slug: 'al-amal', nameEn: 'Al Amal', nameAr: 'الأمل', zoneId: 'central', existingSlug: null },
  { slug: 'al-faruq', nameEn: 'Al Faruq', nameAr: 'الفاروق', zoneId: 'central', existingSlug: null },
  { slug: 'al-faisaliyah', nameEn: 'Al Faisaliyah', nameAr: 'الفيصلية', zoneId: 'central', existingSlug: null },
];

const ZONE_BY_ID = Object.fromEntries(RIYADH_ZONES.map((z) => [z.id, z]));

export const allRiyadhDistrictsSeo = RAW_RIYADH_DISTRICTS.map((item) => {
  const zoneMeta = ZONE_BY_ID[item.zoneId];
  return {
    slug: item.slug,
    name: { en: item.nameEn, ar: item.nameAr },
    zoneId: item.zoneId,
    zone: zoneMeta.name,
    existingSlug: item.existingSlug,
    isExistingLandingPage: Boolean(item.existingSlug),
    keywords: generateDistrictKeywords(item.nameEn),
    keywordMap: generateDistrictKeywordMap(item.nameEn),
  };
});

export const newRiyadhDistrictsSeo = allRiyadhDistrictsSeo.filter(
  (district) => !district.isExistingLandingPage
);

export const riyadhDistrictsByZone = RIYADH_ZONES.map((zone) => ({
  ...zone,
  districts: allRiyadhDistrictsSeo.filter((d) => d.zoneId === zone.id),
}));

export const riyadhDistrictKeywordsSummary = {
  totalZones: RIYADH_ZONES.length,
  totalDistricts: allRiyadhDistrictsSeo.length,
  existingDistrictLandingPages: allRiyadhDistrictsSeo.filter((d) => d.isExistingLandingPage).length,
  newDistrictsAdded: newRiyadhDistrictsSeo.length,
  variationsPerDistrict: KEYWORD_VARIATION_BUILDERS.length,
  totalKeywordCombinations: allRiyadhDistrictsSeo.length * KEYWORD_VARIATION_BUILDERS.length,
  newKeywordCombinations: newRiyadhDistrictsSeo.length * KEYWORD_VARIATION_BUILDERS.length,
};
