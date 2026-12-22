/**
 * Unified 18-District Riyadh Local SEO Data (`src/data/riyadhDistricts.js`)
 * Preserves ALL 10 existing district records from `districtsData.js` untouched
 * (same slugs, EN/AR titles, descriptions, coordinates, FAQs), enriches them with
 * Urdu (UR) localization, and adds the 8 missing Riyadh districts for full coverage.
 */

import { districtsList as existingDistricts } from './districtsData.js';

const EXISTING_URDU_ENRICHMENT = {
  'al-malqa': {
    nameUr: 'الملقا',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'الملقا میں تیز اور پیشہ ورانہ گھر شفٹنگ اور فرنیچر اسمبلی سروس',
    keywordsUr: 'الملقا موورز ریاض, الملقا میں گھر شفٹنگ, ڈینا ٹرک الملقا, فرنیچر فکسنگ الملقا',
  },
  'al-narjis': {
    nameUr: 'النرجس',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'النرجس میں ولا شفٹنگ، فرنیچر منتقلی اور محفوظ پیکنگ سروس',
    keywordsUr: 'النرجس موورز ریاض, النرجس ولا شفٹنگ, ڈینا ٹرک النرجس, پیکنگ سروس النرجس',
  },
  'al-yasmin': {
    nameUr: 'الیاسمین',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'شمالی ریاض کے علاقے الیاسمین میں پیشہ ورانہ رہائشی شفٹنگ و پیکنگ',
    keywordsUr: 'الیاسمین موورز ریاض, الیاسمین گھر شفٹنگ, اکییا فرنیچر اسمبلی الیاسمین',
  },
  'al-sahafa': {
    nameUr: 'الصحافہ',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'الصحافہ میں قابلِ اعتماد ہاؤس موورز اور محفوظ فرنیچر پروٹیکشن',
    keywordsUr: 'الصحافہ موورز ریاض, الصحافہ فرنیچر موونگ, ڈینا ٹرک الصحافہ',
  },
  hittin: {
    nameUr: 'حطین',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'حطین میں معیاری، محفوظ اور تیز ولا و اپارٹمنٹ شفٹنگ سروس',
    keywordsUr: 'حطین موورز ریاض, حطین ولا موونگ, محفوظ پیکنگ حطین',
  },
  'al-aqiq': {
    nameUr: 'العقیق',
    zoneUr: 'شمالی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'کافد (KAFD) کے قریب العقیق میں تیز ڈینا ٹرک اور فلیٹ شفٹنگ',
    keywordsUr: 'العقیق موورز ریاض, کافد کے قریب موورز, اپارٹمنٹ شفٹنگ العقیق',
  },
  'al-rawdah': {
    nameUr: 'الروضہ',
    zoneUr: 'مشرقی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'مشرقی ریاض کے علاقے الروضہ میں محفوظ ٹرانسپورٹ اور ملٹی لیئر پیکنگ',
    keywordsUr: 'الروضہ موورز ریاض, مشرقی ریاض موورز, ڈینا ٹرک الروضہ',
  },
  'al-hamra': {
    nameUr: 'الحمراء',
    zoneUr: 'مشرقی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'مشرقی ریاض کے علاقے الحمراء میں مکمل شفٹنگ اور پیکنگ سروس',
    keywordsUr: 'الحمراء موورز ریاض, الحمراء گھر شفٹنگ, فرنیچر پیکنگ الحمراء',
  },
  'al-olaya': {
    nameUr: 'العلیا',
    zoneUr: 'وسطی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'العلیا میں کارپوریٹ آفس ریلوکیشن اور اپارٹمنٹ موونگ کے ماہرین',
    keywordsUr: 'العلیا موورز ریاض, آفس شفٹنگ العلیا, اپارٹمنٹ موونگ العلیا',
  },
  'al-nakheel': {
    nameUr: 'النخیل',
    zoneUr: 'شمال مغربی ریاض',
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: 'النخیل میں لگژری ولا ریلوکیشن اور قیمتی فرنیچر کی خصوصی حفاظت',
    keywordsUr: 'النخیل موورز ریاض, ولا شفٹنگ النخیل, فرنیچر حفاظت النخیل',
  },
};

function enrichExistingDistrict(district) {
  const ur = EXISTING_URDU_ENRICHMENT[district.slug] || {
    nameUr: district.name.ar,
    zoneUr: district.zone.ar,
    dispatchTimeUr: '20 سے 30 منٹ',
    taglineUr: `${district.name.ar} میں تیز اور محفوظ موونگ اور پیکنگ سروس`,
    keywordsUr: `${district.name.ar} موورز ریاض, گھر شفٹنگ, ڈینا ٹرک`,
  };

  return {
    ...district,
    zoneGroup: getZoneGroupId(district.zone.en, district.slug),
    name: {
      ...district.name,
      ur: district.name.ur || ur.nameUr,
    },
    fullName: {
      ...district.fullName,
      ur: district.fullName.ur || `${ur.nameUr}، ریاض`,
    },
    zone: {
      ...district.zone,
      ur: district.zone.ur || ur.zoneUr,
    },
    dispatchTime: {
      ...district.dispatchTime,
      ur: district.dispatchTime.ur || ur.dispatchTimeUr,
    },
    nearbyRoads: {
      ...district.nearbyRoads,
      ur: district.nearbyRoads.ur || district.nearbyRoads.ar,
    },
    landmarks: {
      ...district.landmarks,
      ur: district.landmarks.ur || district.landmarks.ar,
    },
    highlights: {
      ...district.highlights,
      ur: district.highlights.ur || [
        `${ur.nameUr} میں تیز اور محفوظ ڈینا ٹرک سروس`,
        'ماہر کارپینٹرز کے ذریعے بیڈروم اور کچن فرنیچر کی ڈس اسمبلنگ و اسمبلنگ',
        'شیشے، ٹی وی اور نازک سامان کے لیے ملٹی لیئر ببل ریپ پیکنگ',
      ],
    },
    seoTitle: {
      ...district.seoTitle,
      ur:
        district.seoTitle.ur ||
        `${ur.nameUr} ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس`,
    },
    seoDescription: {
      ...district.seoDescription,
      ur:
        district.seoDescription.ur ||
        `${ur.nameUr} ریاض میں پیشہ ورانہ موورز اینڈ پیکرز۔ گھر اور ولا شفٹنگ، فرنیچر ڈس اسمبلنگ و اسمبلنگ، ببل ریپ پیکنگ اور تیز ڈینا ٹرک۔ کال کریں: +966 53 894 6426`,
    },
    keywords: {
      en: `movers in ${district.name.en} riyadh, ${district.name.en} moving company, furniture movers ${district.name.en}, packing services ${district.name.en}, dina truck ${district.name.en}`,
      ar: `نقل عفش ${district.name.ar}, شركة نقل عفش حي ${district.name.ar} بالرياض, دينا نقل عفش ${district.name.ar}, فك وتركيب اثاث ${district.name.ar}`,
      ur: ur.keywordsUr,
    },
    h1: {
      ...district.h1,
      ur: district.h1.ur || `${ur.nameUr} ریاض میں موورز اینڈ پیکرز`,
    },
    tagline: {
      ...district.tagline,
      ur: district.tagline.ur || ur.taglineUr,
    },
    faqs: district.faqs.map((faq) => ({
      ...faq,
      qUr:
        faq.qUr ||
        `کیا آپ ${ur.nameUr} ریاض میں مکمل موونگ اور پیکنگ سروس فراہم کرتے ہیں؟`,
      aUr:
        faq.aUr ||
        `جی ہاں، ہم ${ur.nameUr} میں 24/7 ڈینا ٹرک، ماہر کارپینٹرز اور ملٹی لیئر ببل ریپ پیکنگ فراہم کرتے ہیں۔ فوری بکنگ کے لیے +966 53 894 6426 پر رابطہ کریں۔`,
    })),
  };
}

function getZoneGroupId(zoneEn = '', slug = '') {
  if (slug === 'al-nakheel') return 'central-west';
  const lower = zoneEn.toLowerCase();
  if (lower.includes('north')) return 'north';
  if (lower.includes('east')) return 'east';
  if (lower.includes('south')) return 'south';
  return 'central-west';
}

const MISSING_EIGHT_DISTRICTS = [
  {
    slug: 'al-yarmouk',
    zoneGroup: 'east',
    name: { en: 'Al Yarmouk', ar: 'اليرموك', ur: 'الیرموک' },
    fullName: { en: 'Al Yarmouk District, Riyadh', ar: 'حي اليرموك بالرياض', ur: 'الیرموک، ریاض' },
    zone: { en: 'East Riyadh', ar: 'شرق الرياض', ur: 'مشرقی ریاض' },
    postalCode: '13243',
    coordinates: { lat: 24.8054, lng: 46.7834 },
    dispatchTime: { en: '20-30 minutes', ar: '20 إلى 30 دقيقة', ur: '20 سے 30 منٹ' },
    nearbyRoads: {
      en: ['Dammam Road', 'Sheikh Jaber Al Ahmad Al Sabah Road', 'Al Sahaba Road'],
      ar: ['طريق الدمام', 'طريق الشيخ جابر الأحمد الصباح', 'شارع الصحابة'],
      ur: ['دمام روڈ', 'شیخ جابر الاحمد روڈ', 'الصحابہ روڈ'],
    },
    landmarks: {
      en: ['Al Yarmouk Park', 'Al Sahaba Commercial Street', 'Dammam Highway Interchange', 'Al Yarmouk Square'],
      ar: ['حديقة اليرموك', 'شارع الصحابة التجاري', 'تقاطع طريق الدمام', 'ميدان اليرموك'],
      ur: ['الیرموک پارک', 'الصحابہ کمرشل اسٹریٹ', 'دمام ہائی وے انٹرچینج', 'الیرموک اسکوائر'],
    },
    highlights: {
      en: [
        'Fast Dina truck arrival across East Riyadh along Dammam Road',
        'Full packing for family villas, compounds, and modern apartments',
        'Skilled carpenters for IKEA, Turkish, and bedroom set reassembly',
      ],
      ar: [
        'وصول سريع لشاحنات دينا شرق الرياض عبر طريق الدمام',
        'تغليف كامل للفلل العائلية والمجمعات السكنية والشقق الحديثة',
        'نجارون محترفون لفك وتركيب غرف النوم وأثاث ايكيا والأتراك',
      ],
      ur: [
        'دمام روڈ کے قریب مشرقی ریاض میں تیز ڈینا ٹرک سروس',
        'فیملی ولاز، کمپاؤنڈز اور جدید اپارٹمنٹس کے لیے مکمل پیکنگ',
        'اکییا اور بیڈروم فرنیچر ڈس اسمبلنگ و اسمبلنگ کے ماہر کارپینٹرز',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Yarmouk, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي اليرموك بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'الیرموک ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Reliable movers and packers in Al Yarmouk, East Riyadh. House and villa moving, furniture dismantling, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'أفضل شركة نقل عفش حي اليرموك بشرق الرياض. دينا نقل اثاث مغلقة، فك وتركيب غرف نوم، تغليف بابلز وكرتون، ووصول سريع خلال 30 دقيقة. اتصل: 0538946426.',
      ur: 'الیرموک مشرقی ریاض میں قابلِ اعتماد موورز اینڈ پیکرز۔ گھر اور ولا شفٹنگ، فرنیچر فکسنگ، ببل ریپ پیکنگ اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al yarmouk riyadh, al yarmouk moving company, furniture movers al yarmouk, dina truck al yarmouk',
      ar: 'نقل عفش اليرموك, شركة نقل عفش حي اليرموك بالرياض, دينا نقل عفش اليرموك, تغليف اثاث اليرموك',
      ur: 'الیرموک موورز ریاض, الیرموک گھر شفٹنگ, ڈینا ٹرک الیرموک, پیکنگ سروس الیرموک',
    },
    h1: {
      en: 'Movers and Packers in Al Yarmouk, Riyadh',
      ar: 'شركة نقل عفش حي اليرموك بالرياض',
      ur: 'الیرموک ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Swift Residential Relocation & Furniture Assembly in Al Yarmouk, East Riyadh',
      ar: 'نقل عفش سريع وآمن مع فك وتركيب متكامل لجميع غرف النوم بحي اليرموك',
      ur: 'مشرقی ریاض کے علاقے الیرموک میں تیز رہائشی شفٹنگ اور فرنیچر اسمبلی',
    },
    faqs: [
      {
        qEn: 'How fast can a moving truck reach Al Yarmouk district?',
        aEn: 'Our East Riyadh fleet operates right along Dammam Road and Al Sahaba Street, reaching Al Yarmouk addresses within 20 to 30 minutes.',
        qAr: 'كم يستغرق وصول دينا نقل العفش إلى حي اليرموك؟',
        aAr: 'يتمركز أسطولنا في شرق الرياض بالقرب من طريق الدمام وشارع الصحابة، مما يضمن الوصول إلى حي اليرموك خلال 20 إلى 30 دقيقة.',
        qUr: 'الیرموک میں موونگ ٹرک کتنی دیر میں پہنچتا ہے؟',
        aUr: 'ہمارا مشرقی ریاض فلیٹ دمام روڈ کے قریب موجود ہے اور 20 سے 30 منٹ میں الیرموک پہنچ جاتا ہے۔',
      },
      {
        qEn: 'Do you include packing cartons and bubble wrap in Al Yarmouk?',
        aEn: 'Yes, we bring 5-layer corrugated boxes, air bubble wrap rolls, moving blankets, and stretch film directly to your door in Al Yarmouk.',
        qAr: 'هل تشمل الخدمة كراتين التغليف ورولات البابلز في حي اليرموك؟',
        aAr: 'نعم، نوفر كراتين مقواة 5 طبقات ورولات بابلز هوائي وبطانيات حماية وأشرطة لاصقة مباشرة في موقعك بحي اليرموك.',
        qUr: 'کیا الیرموک میں پیکنگ کارٹنز اور ببل ریپ فراہم کیے جاتے ہیں؟',
        aUr: 'جی ہاں، ہم 5 لیئر مضبوط کارٹنز، ببل ریپ اور اسٹریچ فلم آپ کے گھر تک فراہم کرتے ہیں۔',
      },
    ],
  },
  {
    slug: 'al-munsiyah',
    zoneGroup: 'east',
    name: { en: 'Al Munsiyah', ar: 'المونسية', ur: 'المونسیہ' },
    fullName: { en: 'Al Munsiyah District, Riyadh', ar: 'حي المونسية بالرياض', ur: 'المونسیہ، ریاض' },
    zone: { en: 'East Riyadh', ar: 'شرق الرياض', ur: 'مشرقی ریاض' },
    postalCode: '13249',
    coordinates: { lat: 24.8194, lng: 46.7621 },
    dispatchTime: { en: '20-30 minutes', ar: '20 إلى 30 دقيقة', ur: '20 سے 30 منٹ' },
    nearbyRoads: {
      en: ['Al Thumamah Road', 'Dammam Road', 'Sheikh Jaber Al Ahmad Road'],
      ar: ['طريق الثمامة', 'طريق الدمام', 'طريق الشيخ جابر الأحمد'],
      ur: ['الثمامہ روڈ', 'دمام روڈ', 'شیخ جابر الاحمد روڈ'],
    },
    landmarks: {
      en: ['Al Munsiyah Square', 'Al Thumamah Commercial Axis', 'Al Munsiyah Family Park', 'Sabic Road Corridor'],
      ar: ['ميدان المونسية', 'محور طريق الثمامة التجاري', 'حديقة المونسية العائلية', 'طريق سابك'],
      ur: ['المونسیہ اسکوائر', 'الثمامہ کمرشل محور', 'المونسیہ فیملی پارک', 'سابک روڈ کوریڈور'],
    },
    highlights: {
      en: [
        'Dedicated crew serving newly built villas and duplexes in Al Munsiyah',
        'Protective floor mats and corner guards for scratch-free move-ins',
        'Same-day enclosed Dina trucks with upfront SAR pricing',
      ],
      ar: [
        'فريق متخصص لخدمة الفلل والدوبلكسات الحديثة في حي المونسية',
        'حماية كاملة للأرضيات والزوايا لضمان نقل خالٍ من الخدوش',
        'شاحنات دينا مغلقة في نفس اليوم بأسعار واضحة بالريال السعودي',
      ],
      ur: [
        'المونسیہ کے نئے ولاز اور ڈوپلیکسز کے لیے خصوصی ٹیم',
        'خراشوں سے بچاؤ کے لیے فلور میٹس اور کارنر گارڈز',
        'اسی دن ڈینا ٹرک سروس اور شفاف ریال ریٹس',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Munsiyah, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي المونسية بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'المونسیہ ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Top movers and packers in Al Munsiyah, Riyadh. Expert villa shifting, IKEA bedroom assembly, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'شركة نقل عفش حي المونسية بالرياض. نقل فلل وشقق، فك وتركيب غرف نوم ومطابخ، تغليف بابلز متين ودينا مغلقة على مدار 24 ساعة. اتصل: 0538946426.',
      ur: 'المونسیہ ریاض میں بہترین موورز اینڈ پیکرز۔ ولا شفٹنگ، بیڈروم اسمبلی، ببل ریپ پیکنگ اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al munsiyah riyadh, al munsiyah moving company, villa movers al munsiyah, packing al munsiyah',
      ar: 'نقل عفش المونسية, شركة نقل عفش حي المونسية بالرياض, دينا نقل عفش المونسية',
      ur: 'المونسیہ موورز ریاض, المونسیہ ولا شفٹنگ, ڈینا ٹرک المونسیہ',
    },
    h1: {
      en: 'Movers and Packers in Al Munsiyah, Riyadh',
      ar: 'شركة نقل عفش حي المونسية بالرياض',
      ur: 'المونسیہ ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Trusted Villa & Apartment Moving With Multi-Layer Packing in Al Munsiyah',
      ar: 'نقل فلل وشقق موثوق مع تغليف بابلز متعدد الطبقات بحي المونسية',
      ur: 'المونسیہ میں ملٹی لیئر پیکنگ کے ساتھ قابلِ اعتماد ولا و اپارٹمنٹ شفٹنگ',
    },
    faqs: [
      {
        qEn: 'Can you move large villas in Al Munsiyah in one day?',
        aEn: 'Yes, we deploy multiple enclosed Dina trucks and a full carpentry crew simultaneously to complete most Al Munsiyah villa moves within a single day.',
        qAr: 'هل يمكنكم نقل فيلا كاملة في حي المونسية خلال يوم واحد؟',
        aAr: 'نعم، نوفر عدة شاحنات دينا مغلقة وفريق نجارين متكامل لإنجاز معظم عمليات نقل الفلل في حي المونسية خلال يوم واحد فقط.',
        qUr: 'کیا المونسیہ میں پورا ولا ایک دن میں شفٹ ہو سکتا ہے؟',
        aUr: 'جی ہاں، ہم متعدد ڈینا ٹرکس اور مکمل کارپینٹری ٹیم بھیج کر اکثر ولاز ایک ہی دن میں شفٹ کر دیتے ہیں۔',
      },
    ],
  },
  {
    slug: 'qurtubah',
    zoneGroup: 'east',
    name: { en: 'Qurtubah', ar: 'قرطبة', ur: 'قرطبہ' },
    fullName: { en: 'Qurtubah District, Riyadh', ar: 'حي قرطبة بالرياض', ur: 'قرطبہ، ریاض' },
    zone: { en: 'East Riyadh', ar: 'شرق الرياض', ur: 'مشرقی ریاض' },
    postalCode: '13245',
    coordinates: { lat: 24.8032, lng: 46.7327 },
    dispatchTime: { en: '20-30 minutes', ar: '20 إلى 30 دقيقة', ur: '20 سے 30 منٹ' },
    nearbyRoads: {
      en: ['Airport Road', 'Dammam Road', 'Al Thumamah Road'],
      ar: ['طريق المطار', 'طريق الدمام', 'طريق الثمامة'],
      ur: ['ایئرپورٹ روڈ', 'دمام روڈ', 'الثمامہ روڈ'],
    },
    landmarks: {
      en: ['Qurtubah Gate', 'Riyadh Business Front Area', 'Al Thumamah Interchange', 'Qurtubah Park'],
      ar: ['بوابة قرطبة', 'محيط واجهة الرياض للأعمال', 'تقاطع طريق الثمامة', 'حديقة قرطبة'],
      ur: ['قرطبہ گیٹ', 'ریاض بزنس فرنٹ ایریا', 'الثمامہ انٹرچینج', 'قرطبہ پارک'],
    },
    highlights: {
      en: [
        'Fast corporate office and residential relocation near Riyadh Front',
        'Ideal access to Airport Road and Northern/Eastern Ring corridors',
        'Specialized handling for electronics, glass tables, and luxury sofas',
      ],
      ar: [
        'نقل سريع للمكاتب والشركات والمنازل بالقرب من واجهة الرياض',
        'وصول مباشر عبر طريق المطار والدائري الشرقي والشمالي',
        'عناية فائقة بالأجهزة الإلكترونية والطاولات الزجاجية والمجالس الفاخرة',
      ],
      ur: [
        'ریاض فرنٹ کے قریب تیز آفس اور رہائشی شفٹنگ',
        'ایئرپورٹ روڈ اور مشرقی/شمالی رنگ روڈ سے آسان رسائی',
        'الیکٹرانکس، شیشے کی میزوں اور لگژری صوفوں کی خصوصی حفاظت',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Qurtubah, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي قرطبة بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'قرطبہ ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Professional movers and packers in Qurtubah, Riyadh near Riyadh Front & Airport Road. Home, villa & office relocation with bubble wrap packing. Call +966 53 894 6426.',
      ar: 'شركة نقل عفش حي قرطبة بالرياض بالقرب من واجهة الرياض وطريق المطار. نقل منازل وفلل ومكاتب مع فك وتركيب وتغليف بابلز. اتصل: 0538946426.',
      ur: 'قرطبہ ریاض (ایئرپورٹ روڈ کے قریب) میں پیشہ ورانہ موورز اینڈ پیکرز۔ گھر، ولا اور آفس شفٹنگ۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in qurtubah riyadh, qurtubah moving company, office movers qurtubah, furniture packing qurtubah',
      ar: 'نقل عفش قرطبة, شركة نقل عفش حي قرطبة بالرياض, دينا نقل عفش قرطبة',
      ur: 'قرطبہ موورز ریاض, قرطبہ گھر شفٹنگ, ڈینا ٹرک قرطبہ',
    },
    h1: {
      en: 'Movers and Packers in Qurtubah, Riyadh',
      ar: 'شركة نقل عفش حي قرطبة بالرياض',
      ur: 'قرطبہ ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Home, Villa & Corporate Office Relocation Specialists in Qurtubah',
      ar: 'خبراء نقل المنازل والفلل والمكاتب والشركات في حي قرطبة بالرياض',
      ur: 'قرطبہ میں گھر، ولا اور کارپوریٹ آفس شفٹنگ کے ماہرین',
    },
    faqs: [
      {
        qEn: 'Do you relocate offices near Riyadh Front and Qurtubah Gate?',
        aEn: 'Yes, we handle weekend and after-hours office moves around Qurtubah Gate and Riyadh Business Front with minimal downtime.',
        qAr: 'هل تنقلون المكاتب بالقرب من بوابة قرطبة وواجهة الرياض؟',
        aAr: 'نعم، ننفذ عمليات نقل المكاتب والشركات في عطلة نهاية الأسبوع والمساء بالقرب من بوابة قرطبة وواجهة الرياض دون تعطيل العمل.',
        qUr: 'کیا آپ قرطبہ گیٹ اور ریاض فرنٹ کے قریب آفس شفٹنگ کرتے ہیں؟',
        aUr: 'جی ہاں، ہم کام میں خلل ڈالے بغیر ویک اینڈ اور شام کے اوقات میں آفس شفٹنگ کرتے ہیں۔',
      },
    ],
  },
  {
    slug: 'al-sulaimaniyah',
    zoneGroup: 'central-west',
    name: { en: 'Al Sulaimaniyah', ar: 'السليمانية', ur: 'السلیمانیہ' },
    fullName: { en: 'Al Sulaimaniyah District, Riyadh', ar: 'حي السليمانية بالرياض', ur: 'السلیمانیہ، ریاض' },
    zone: { en: 'Central Riyadh', ar: 'وسط الرياض', ur: 'وسطی ریاض' },
    postalCode: '12242',
    coordinates: { lat: 24.7024, lng: 46.7042 },
    dispatchTime: { en: '20-30 minutes', ar: '20 إلى 30 دقيقة', ur: '20 سے 30 منٹ' },
    nearbyRoads: {
      en: ['Prince Abdulaziz Ibn Musaid Ibn Jalawi Street', 'King Abdulaziz Road', 'Tahlia Street (Prince Mohammed Bin Abdulaziz)'],
      ar: ['شارع الأمير عبدالعزيز بن مساعد بن جلوي', 'طريق الملك عبدالعزيز', 'شارع التحلية'],
      ur: ['پرنس عبدالعزیز اسٹریٹ', 'کنگ عبدالعزیز روڈ', 'تحلیہ اسٹریٹ'],
    },
    landmarks: {
      en: ['Tahlia Street Corridor', 'King Fahad Medical City Area', 'Al Sulaimaniyah Plaza', 'Dabab Street'],
      ar: ['شارع التحلية', 'محيط مدينة الملك فهد الطبية', 'السليمانية بلازا', 'شارع الضباب'],
      ur: ['تحلیہ اسٹریٹ', 'کنگ فہد میڈیکل سٹی ایریا', 'السلیمانیہ پلازہ', 'ضباب اسٹریٹ'],
    },
    highlights: {
      en: [
        'Experienced in apartment buildings, clinics, and commercial offices along Tahlia Street',
        'Careful staircase and freight elevator handling in central Riyadh',
        '24/7 dispatch with transparent quotes via WhatsApp',
      ],
      ar: [
        'خبرة في نقل الشقق والعيادات والمكاتب التجارية على شارع التحلية',
        'تعامل آمن مع السلالم ومصاعد الخدمات في وسط الرياض',
        'خدمة على مدار 24 ساعة وتسعيرة فورية شفافة عبر واتساب',
      ],
      ur: [
        'تحلیہ اسٹریٹ کے اپارٹمنٹس، کلینکس اور دفاتر کی منتقلی کا تجربہ',
        'وسطی ریاض کی عمارتوں میں سیڑھیوں اور لفٹ کا محفوظ استعمال',
        'واٹس ایپ پر فوری کوٹیشن اور 24/7 ڈسپیچ',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Sulaimaniyah, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي السليمانية بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'السلیمانیہ ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Trusted movers and packers in Al Sulaimaniyah, Central Riyadh. Apartment shifting, office relocation, bedroom assembly, and bubble wrap packing. Call +966 53 894 6426.',
      ar: 'شركة نقل عفش حي السليمانية وسط الرياض. نقل شقق ومكاتب وعيادات، فك وتركيب غرف نوم، تغليف بابلز ودينا مغلقة 24 ساعة. اتصل: 0538946426.',
      ur: 'السلیمانیہ وسطی ریاض میں قابلِ اعتماد موورز اینڈ پیکرز۔ اپارٹمنٹ شفٹنگ، آفس ریلوکیشن اور محفوظ پیکنگ۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al sulaimaniyah riyadh, moving company al sulaimaniyah, office movers tahlia street, apartment movers central riyadh',
      ar: 'نقل عفش السليمانية, شركة نقل عفش حي السليمانية بالرياض, دينا نقل عفش السليمانية',
      ur: 'السلیمانیہ موورز ریاض, تحلیہ اسٹریٹ موورز, ڈینا ٹرک السلیمانیہ',
    },
    h1: {
      en: 'Movers and Packers in Al Sulaimaniyah, Riyadh',
      ar: 'شركة نقل عفش حي السليمانية بالرياض',
      ur: 'السلیمانیہ ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Central Riyadh Apartment, Office & Furniture Moving Specialists in Al Sulaimaniyah',
      ar: 'خدمات نقل الشقق والمكاتب والأثاث باحترافية في قلب حي السليمانية بالرياض',
      ur: 'وسطی ریاض کے علاقے السلیمانیہ میں اپارٹمنٹ، آفس اور فرنیچر شفٹنگ کے ماہرین',
    },
    faqs: [
      {
        qEn: 'Do you navigate narrow streets and older apartments in Al Sulaimaniyah?',
        aEn: 'Yes, we supply suitably sized enclosed Dina trucks and protective moving blankets designed for Al Sulaimaniyah residential lanes and staircases.',
        qAr: 'هل تتعاملون مع الشوارع الضيقة والشقق في حي السليمانية؟',
        aAr: 'نعم، نوفر شاحنات دينا مناسبة للأحياء الداخلية مع بطانيات حماية ومعدات نقل مخصصة للسلالم والمداخل في حي السليمانية.',
        qUr: 'کیا آپ السلیمانیہ کی تنگ گلیوں اور اپارٹمنٹس میں شفٹنگ کرتے ہیں؟',
        aUr: 'جی ہاں، ہم مناسب سائز کے بند ڈینا ٹرکس اور سیڑھیوں کے لیے خصوصی حفاظتی آلات استعمال کرتے ہیں۔',
      },
    ],
  },
  {
    slug: 'al-malaz',
    zoneGroup: 'central-west',
    name: { en: 'Al Malaz', ar: 'الملز', ur: 'الملز' },
    fullName: { en: 'Al Malaz District, Riyadh', ar: 'حي الملز بالرياض', ur: 'الملز، ریاض' },
    zone: { en: 'Central Riyadh', ar: 'وسط الرياض', ur: 'وسطی ریاض' },
    postalCode: '12836',
    coordinates: { lat: 24.6647, lng: 46.7294 },
    dispatchTime: { en: '20-30 minutes', ar: '20 إلى 30 دقيقة', ur: '20 سے 30 منٹ' },
    nearbyRoads: {
      en: ['Salah Al Din Al Ayyubi Road (Siteen Street)', 'Khurais Road', 'Al Ihsa Street'],
      ar: ['طريق صلاح الدين الأيوبي (الستين)', 'طريق خريص', 'شارع الإحساء'],
      ur: ['صلاح الدین الایوبی روڈ (ستین اسٹریٹ)', 'خریص روڈ', 'الاحساء اسٹریٹ'],
    },
    landmarks: {
      en: ['Prince Faisal Bin Fahd Stadium', 'King Abdullah Park', 'Riyadh Zoo Area', 'Siteen Street Commercial Strip'],
      ar: ['استاد الأمير فيصل بن فهد', 'حديقة الملك عبدالله', 'محيط حديقة الحيوانات', 'شارع الستين التجاري'],
      ur: ['پرنس فیصل بن فہد اسٹیڈیم', 'کنگ عبداللہ پارک', 'ریاض چڑیا گھر ایریا', 'ستین اسٹریٹ'],
    },
    highlights: {
      en: [
        'Affordable apartment and family home shifting across all Al Malaz blocks',
        'Quick access via Siteen Street, Al Ihsa Street, and Khurais Road',
        'Complete furniture disassembly, wrapping, loading, and setup',
      ],
      ar: [
        'نقل شقق ومنازل عائلية بأسعار مناسبة في كافة مربعات حي الملز',
        'وصول سريع عبر شارع الستين وشارع الإحساء وطريق خريص',
        'فك وتغليف وتحميل وتركيب شامل لجميع قطع الأثاث',
      ],
      ur: [
        'الملز کے تمام بلاکس میں مناسب قیمت پر فیملی اور اپارٹمنٹ شفٹنگ',
        'ستین اسٹریٹ، الاحساء اسٹریٹ اور خریص روڈ سے تیز رسائی',
        'فرنیچر کی مکمل ڈس اسمبلنگ، پیکنگ، لوڈنگ اور سیٹ اپ',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Malaz, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي الملز بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'الملز ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Affordable movers and packers in Al Malaz, Riyadh. Safe apartment shifting, furniture carpentry, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'أفضل شركة نقل عفش حي الملز بالرياض بأسعار تنافسية. دينا نقل اثاث مغلقة، فك وتركيب غرف نوم، وتغليف كراتين وبابلز على مدار 24 ساعة. اتصل: 0538946426.',
      ur: 'الملز ریاض میں مناسب قیمت موورز اینڈ پیکرز۔ محفوظ اپارٹمنٹ شفٹنگ، فرنیچر کارپینٹری اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al malaz riyadh, cheap movers al malaz, furniture movers al malaz, dina truck siteen street',
      ar: 'نقل عفش الملز, شركة نقل عفش حي الملز بالرياض, دينا نقل عفش الملز',
      ur: 'الملز موورز ریاض, سستے موورز الملز, ڈینا ٹرک الملز',
    },
    h1: {
      en: 'Movers and Packers in Al Malaz, Riyadh',
      ar: 'شركة نقل عفش حي الملز بالرياض',
      ur: 'الملز ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Fast, Budget-Friendly Apartment & Office Moving in Al Malaz, Central Riyadh',
      ar: 'نقل شقق ومكاتب سريع واقتصادي مع تغليف آمن بحي الملز وسط الرياض',
      ur: 'وسطی ریاض کے علاقے الملز میں تیز اور بجٹ دوست اپارٹمنٹ و آفس شفٹنگ',
    },
    faqs: [
      {
        qEn: 'How much does moving a 2-bedroom apartment in Al Malaz cost?',
        aEn: 'Pricing depends on item count, floor access, and packing needs. WhatsApp your photos to +966 53 894 6426 for an upfront SAR quote in under 5 minutes.',
        qAr: 'كم تكلفة نقل شقة غرفتين في حي الملز؟',
        aAr: 'تعتمد التكلفة على كمية الأثاث والطوابق وخدمات التغليف. أرسل صوراً على واتساب 0538946426 للحصول على تسعيرة واضحة بالريال خلال 5 دقائق.',
        qUr: 'الملز میں 2 بیڈروم اپارٹمنٹ شفٹ کرنے کا خرچ کتنا ہے؟',
        aUr: 'قیمت سامان کی مقدار اور پیکنگ کی ضرورت پر منحصر ہوتی ہے۔ فوری ریال کوٹیشن کے لیے +966 53 894 6426 پر واٹس ایپ کریں۔',
      },
    ],
  },
  {
    slug: 'dhahrat-laban',
    zoneGroup: 'central-west',
    name: { en: 'Dhahrat Laban', ar: 'ظهرة لبن', ur: 'ظہرہ لبن' },
    fullName: { en: 'Dhahrat Laban District, Riyadh', ar: 'حي ظهرة لبن بالرياض', ur: 'ظہرہ لبن، ریاض' },
    zone: { en: 'West Riyadh', ar: 'غرب الرياض', ur: 'مغربی ریاض' },
    postalCode: '13784',
    coordinates: { lat: 24.6425, lng: 46.5446 },
    dispatchTime: { en: '25-35 minutes', ar: '25 إلى 35 دقيقة', ur: '25 سے 35 منٹ' },
    nearbyRoads: {
      en: ['Western Ring Road', 'Taif Street', 'Jeddah Road'],
      ar: ['الطريق الدائري الغربي', 'شارع الطائف', 'طريق جدة'],
      ur: ['ویسٹرن رنگ روڈ', 'طائف اسٹریٹ', 'جدہ روڈ'],
    },
    landmarks: {
      en: ['Taif Street Commercial Strip', 'Dhahrat Laban Bridge', 'Wadi Hanifah Western Edge', 'Laban Family Park'],
      ar: ['شارع الطائف التجاري', 'جسر ظهرة لبن', 'الأطراف الغربية لوادي حنيفة', 'حديقة لبن'],
      ur: ['طائف اسٹریٹ کمرشل ایریا', 'ظہرہ لبن پل', 'وادی حنیفہ مغربی کنارہ', 'لبن فیملی پارک'],
    },
    highlights: {
      en: [
        'Dedicated West Riyadh Dina trucks stationed near Taif Street & Western Ring',
        'Complete house, duplex, and apartment shifting with zero hidden fees',
        'Protective bubble wrap, heavy cartons, and careful AC/bedroom dismantling',
      ],
      ar: [
        'شاحنات دينا غرب الرياض متمركزة بالقرب من شارع الطائف والدائري الغربي',
        'نقل شامل للمنازل والدوبلكسات والشقق بدون أي رسوم مخفية',
        'تغليف بابلز وكراتين مقواة وفك وتركيب غرف النوم بعناية فائقة',
      ],
      ur: [
        'طائف اسٹریٹ اور ویسٹرن رنگ روڈ کے قریب مغربی ریاض ڈینا ٹرکس',
        'گھر، ڈوپلیکس اور اپارٹمنٹ کی مکمل شفٹنگ بغیر پوشیدہ چارجز کے',
        'ببل ریپ، مضبوط کارٹنز اور ماہر فرنیچر ڈس اسمبلنگ سروس',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Dhahrat Laban, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي ظهرة لبن بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'ظہرہ لبن ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Reliable movers and packers in Dhahrat Laban, West Riyadh. House shifting, furniture dismantling & assembly, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'شركة نقل عفش حي ظهرة لبن غرب الرياض. دينا نقل اثاث سريعة، فك وتركيب غرف نوم، وتغليف بابلز وكرتون بأفضل الأسعار على مدار 24 ساعة. اتصل: 0538946426.',
      ur: 'ظہرہ لبن مغربی ریاض میں قابلِ اعتماد موورز اینڈ پیکرز۔ گھر شفٹنگ، فرنیچر فکسنگ اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in dhahrat laban riyadh, laban moving company, furniture movers west riyadh, dina truck laban',
      ar: 'نقل عفش ظهرة لبن, شركة نقل عفش لبن بالرياض, دينا نقل عفش ظهرة لبن',
      ur: 'ظہرہ لبن موورز ریاض, لبن گھر شفٹنگ, مغربی ریاض موورز',
    },
    h1: {
      en: 'Movers and Packers in Dhahrat Laban, Riyadh',
      ar: 'شركة نقل عفش حي ظهرة لبن بالرياض',
      ur: 'ظہرہ لبن ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'West Riyadh Trusted Movers for Villas, Duplexes & Apartments in Dhahrat Laban',
      ar: 'الخيار الموثوق لسكان غرب الرياض في نقل الفلل والشقق والدوبلكس بحي ظهرة لبن',
      ur: 'مغربی ریاض کے علاقے ظہرہ لبن میں ولا، ڈوپلیکس اور اپارٹمنٹ شفٹنگ کی قابلِ اعتماد سروس',
    },
    faqs: [
      {
        qEn: 'Do you move from Dhahrat Laban to North or East Riyadh?',
        aEn: 'Yes, we handle long cross-city moves from Dhahrat Laban to Al Malqa, Al Narjis, Al Rawdah, and all other Riyadh districts safely in enclosed Dina trucks.',
        qAr: 'هل تنقلون العفش من ظهرة لبن إلى شمال أو شرق الرياض؟',
        aAr: 'نعم، ننفذ عمليات النقل بين كافة أطراف المدينة من ظهرة لبن إلى الملقا والنرجس والروضة وجميع أحياء الرياض بأمان تام.',
        qUr: 'کیا آپ ظہرہ لبن سے شمالی یا مشرقی ریاض سامان شفٹ کرتے ہیں؟',
        aUr: 'جی ہاں، ہم ظہرہ لبن سے الملقا، النرجس، الروضہ اور ریاض کے تمام علاقوں میں محفوظ ڈینا ٹرک کے ذریعے شفٹنگ کرتے ہیں۔',
      },
    ],
  },
  {
    slug: 'al-shifa',
    zoneGroup: 'south',
    name: { en: 'Al Shifa', ar: 'الشفا', ur: 'الشفا' },
    fullName: { en: 'Al Shifa District, Riyadh', ar: 'حي الشفا بالرياض', ur: 'الشفا، ریاض' },
    zone: { en: 'South Riyadh', ar: 'جنوب الرياض', ur: 'جنوبی ریاض' },
    postalCode: '14713',
    coordinates: { lat: 24.5582, lng: 46.6976 },
    dispatchTime: { en: '25-35 minutes', ar: '25 إلى 35 دقيقة', ur: '25 سے 35 منٹ' },
    nearbyRoads: {
      en: ['Dirab Road', 'Al Khalil Ibn Ahmad Street', 'Southern Ring Road'],
      ar: ['طريق ديراب', 'شارع الخليل بن أحمد', 'الطريق الدائري الجنوبي'],
      ur: ['دیراب روڈ', 'الخلیل بن احمد اسٹریٹ', 'ساؤدرن رنگ روڈ'],
    },
    landmarks: {
      en: ['Al Shifa Park', 'Dirab Road Commercial Axis', 'Al Shifa Mall Area', 'Southern Ring Interchange'],
      ar: ['حديقة الشفا', 'محور طريق ديراب التجاري', 'محيط الشفا مول', 'تقاطع الدائري الجنوبي'],
      ur: ['الشفا پارک', 'دیراب روڈ کمرشل محور', 'الشفا مال ایریا', 'ساؤدرن رنگ انٹرچینج'],
    },
    highlights: {
      en: [
        'Fast South Riyadh coverage across Al Shifa and Dirab Road',
        'Affordable family relocation rates with enclosed dust-free Dina trucks',
        'Trained moving crews for heavy appliances, majlis sofas, and bedrooms',
      ],
      ar: [
        'تغطية سريعة لجنوب الرياض في حي الشفا وطريق ديراب',
        'أسعار مناسبة للعائلات مع شاحنات دينا مغلقة تحمي العفش من الغبار',
        'عمالة مدربة لنقل الأجهزة الثقيلة والمجالس وغرف النوم',
      ],
      ur: [
        'الشفا اور دیراب روڈ میں تیز جنوبی ریاض کوریج',
        'فیملیز کے لیے مناسب ریٹس اور دھول سے محفوظ بند ڈینا ٹرکس',
        'بھاری آلات، مجالس صوفوں اور بیڈروم فرنیچر کے لیے تربیت یافتہ عملہ',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Shifa, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي الشفا بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'الشفا ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Trusted movers and packers in Al Shifa, South Riyadh. Safe house shifting, furniture dismantling, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'أفضل شركة نقل عفش حي الشفا جنوب الرياض. دينا نقل اثاث مغلقة، فك وتركيب غرف نوم، وتغليف بابلز وكرتون بأرخص الأسعار على مدار 24 ساعة. اتصل: 0538946426.',
      ur: 'الشفا جنوبی ریاض میں قابلِ اعتماد موورز اینڈ پیکرز۔ گھر شفٹنگ، فرنیچر فکسنگ اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al shifa riyadh, al shifa moving company, south riyadh movers, dina truck al shifa',
      ar: 'نقل عفش الشفا, شركة نقل عفش حي الشفا بالرياض, دينا نقل عفش جنوب الرياض',
      ur: 'الشفا موورز ریاض, جنوبی ریاض موورز, ڈینا ٹرک الشفا',
    },
    h1: {
      en: 'Movers and Packers in Al Shifa, Riyadh',
      ar: 'شركة نقل عفش حي الشفا بالرياض',
      ur: 'الشفا ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Affordable & Reliable House Moving Services in Al Shifa, South Riyadh',
      ar: 'خدمات نقل أثاث موثوقة وبأسعار مناسبة لسكان حي الشفا جنوب الرياض',
      ur: 'جنوبی ریاض کے علاقے الشفا میں مناسب قیمت اور قابلِ اعتماد گھر شفٹنگ سروس',
    },
    faqs: [
      {
        qEn: 'Do you serve Al Shifa on weekends and late evenings?',
        aEn: 'Yes, our Al Shifa moving crews operate 24/7 including Fridays, weekends, and late evening hours at no extra surcharge.',
        qAr: 'هل تعملون في حي الشفا خلال عطلة نهاية الأسبوع والمساء؟',
        aAr: 'نعم، فرقنا تعمل في حي الشفا على مدار 24 ساعة بما في ذلك يوم الجمعة وعطلات نهاية الأسبوع والفترات المسائية.',
        qUr: 'کیا الشفا میں ویک اینڈ اور رات کے اوقات میں سروس دستیاب ہے؟',
        aUr: 'جی ہاں، ہماری ٹیمیں الشفا میں جمعہ، ویک اینڈ اور رات کے اوقات سمیت 24/7 دستیاب ہیں۔',
      },
    ],
  },
  {
    slug: 'al-aziziyah',
    zoneGroup: 'south',
    name: { en: 'Al Aziziyah', ar: 'العزيزية', ur: 'العزیزیہ' },
    fullName: { en: 'Al Aziziyah District, Riyadh', ar: 'حي العزيزية بالرياض', ur: 'العزیزیہ، ریاض' },
    zone: { en: 'South Riyadh', ar: 'جنوب الرياض', ur: 'جنوبی ریاض' },
    postalCode: '14511',
    coordinates: { lat: 24.5947, lng: 46.7745 },
    dispatchTime: { en: '25-35 minutes', ar: '25 إلى 35 دقيقة', ur: '25 سے 35 منٹ' },
    nearbyRoads: {
      en: ['Al Aziziyah Main Road', 'Al Kharj Road', 'Southern Ring Road'],
      ar: ['طريق العزيزية العام', 'طريق الخرج', 'الطريق الدائري الجنوبي'],
      ur: ['العزیزیہ مین روڈ', 'الخرج روڈ', 'ساؤدرن رنگ روڈ'],
    },
    landmarks: {
      en: ['Al Aziziyah Wholesale Market', 'Al Aziziyah Park', 'Al Kharj Highway Corridor', 'Al Aziziyah Plaza'],
      ar: ['سوق العزيزية المركزي', 'حديقة العزيزية', 'محور طريق الخرج', 'العزيزية بلازا'],
      ur: ['العزیزیہ ہول سیل مارکیٹ', 'العزیزیہ پارک', 'الخرج ہائی وے کوریڈور', 'العزیزیہ پلازہ'],
    },
    highlights: {
      en: [
        'Fast dispatch along Al Kharj Road and Southern Ring Road',
        'Complete residential, warehouse, and shop relocation in Al Aziziyah',
        'High-density bubble wrap, cartons, and furniture assembly by pros',
      ],
      ar: [
        'انطلاق سريع على طول طريق الخرج والدائري الجنوبي',
        'نقل متكامل للمنازل والمستودعات والمحلات التجارية بحي العزيزية',
        'تغليف بابلز سميك وكراتين مقواة وفك وتركيب أثاث باحترافية',
      ],
      ur: [
        'الخرج روڈ اور ساؤدرن رنگ روڈ پر تیز ڈسپیچ',
        'العزیزیہ میں رہائشی، ویئر ہاؤس اور دکان کی مکمل شفٹنگ',
        'مضبوط ببل ریپ، کارٹنز اور ماہر فرنیچر اسمبلی سروس',
      ],
    },
    seoTitle: {
      en: 'Movers and Packers in Al Aziziyah, Riyadh | Fast & Safe Moving - Riyadh Movers Experts',
      ar: 'شركة نقل عفش حي العزيزية بالرياض | دينا وفك وتركيب وتغليف - خبراء الرياض',
      ur: 'العزیزیہ ریاض میں موورز اینڈ پیکرز | تیز اور محفوظ شفٹنگ - ریاض موورز ایکسپرٹس',
    },
    seoDescription: {
      en: 'Professional movers and packers in Al Aziziyah, South Riyadh. Home, shop & warehouse moving, furniture carpentry, bubble wrap packing, and 24/7 Dina trucks. Call +966 53 894 6426.',
      ar: 'شركة نقل عفش حي العزيزية جنوب الرياض. نقل منازل ومستودعات، فك وتركيب غرف نوم، وتغليف بابلز وكرتون مع دينا مغلقة 24 ساعة. اتصل: 0538946426.',
      ur: 'العزیزیہ جنوبی ریاض میں پیشہ ورانہ موورز اینڈ پیکرز۔ گھر، دکان اور ویئر ہاؤس شفٹنگ اور 24/7 ڈینا ٹرک۔ کال کریں: +966 53 894 6426',
    },
    keywords: {
      en: 'movers in al aziziyah riyadh, al aziziyah moving company, south riyadh movers, dina truck al kharj road',
      ar: 'نقل عفش العزيزية, شركة نقل عفش حي العزيزية بالرياض, دينا نقل عفش العزيزية',
      ur: 'العزیزیہ موورز ریاض, العزیزیہ گھر شفٹنگ, ڈینا ٹرک العزیزیہ',
    },
    h1: {
      en: 'Movers and Packers in Al Aziziyah, Riyadh',
      ar: 'شركة نقل عفش حي العزيزية بالرياض',
      ur: 'العزیزیہ ریاض میں موورز اینڈ پیکرز',
    },
    tagline: {
      en: 'Complete Home, Commercial & Warehouse Moving in Al Aziziyah, South Riyadh',
      ar: 'نقل متكامل للمنازل والمحلات والمستودعات بأمان وسرعة بحي العزيزية بالرياض',
      ur: 'جنوبی ریاض کے علاقے العزیزیہ میں گھر، دکان اور ویئر ہاؤس کی مکمل شفٹنگ',
    },
    faqs: [
      {
        qEn: 'Do you handle commercial stock and warehouse moves in Al Aziziyah?',
        aEn: 'Yes, alongside residential house moves, we provide enclosed Dina trucks and loading teams for shops and warehouses near Al Kharj Road.',
        qAr: 'هل تنقلون بضائع المحلات والمستودعات في حي العزيزية؟',
        aAr: 'نعم، بجانب نقل المنازل نوفر شاحنات دينا مغلقة وفرق تحميل لنقل المحلات والمستودعات بالقرب من طريق الخرج.',
        qUr: 'کیا آپ العزیزیہ میں دکانوں اور ویئر ہاؤس کا سامان شفٹ کرتے ہیں؟',
        aUr: 'جی ہاں، گھریلو شفٹنگ کے ساتھ ساتھ ہم الخرج روڈ کے قریب دکانوں اور ویئر ہاؤسز کے لیے بھی ڈینا ٹرک اور لوڈنگ ٹیم فراہم کرتے ہیں۔',
      },
    ],
  },
];

export const riyadhDistricts = [
  ...existingDistricts.map(enrichExistingDistrict),
  ...MISSING_EIGHT_DISTRICTS,
];

export const ZONE_DEFINITIONS = [
  {
    id: 'north',
    label: {
      en: 'North Riyadh',
      ar: 'شمال الرياض',
      ur: 'شمالی ریاض',
    },
  },
  {
    id: 'east',
    label: {
      en: 'East Riyadh',
      ar: 'شرق الرياض',
      ur: 'مشرقی ریاض',
    },
  },
  {
    id: 'central-west',
    label: {
      en: 'Central & West Riyadh',
      ar: 'وسط وغرب الرياض',
      ur: 'وسطی اور مغربی ریاض',
    },
  },
  {
    id: 'south',
    label: {
      en: 'South Riyadh',
      ar: 'جنوب الرياض',
      ur: 'جنوبی ریاض',
    },
  },
];

export const districtsByZone = ZONE_DEFINITIONS.map((zone) => ({
  ...zone,
  districts: riyadhDistricts.filter((d) => d.zoneGroup === zone.id),
}));

export function getDistrictBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return riyadhDistricts.find((d) => d.slug === cleanSlug) || null;
}
