/**
 * Complete Riyadh Neighborhoods Directory (84+ Districts in EN / AR / UR)
 * Organized by geographic zone for Local SEO & user navigation.
 *
 * PRESERVATION RULE:
 * - Maps ONLY the 18 existing dedicated landing pages via `dedicatedSlug`.
 * - Does NOT create new doorway routes or alter existing URLs/slugs.
 * - Do NOT import this full list into individual `/districts/*` pages
 *   so each dedicated district page stays strictly focused on its own neighborhood.
 */

export const ALL_RIYADH_ZONES = [
  {
    id: 'north',
    label: {
      en: 'North Riyadh',
      ar: 'شمال الرياض',
      ur: 'شمالی ریاض',
    },
  },
  {
    id: 'central',
    label: {
      en: 'Central Riyadh',
      ar: 'وسط الرياض',
      ur: 'وسطی ریاض',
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
    id: 'west',
    label: {
      en: 'West Riyadh',
      ar: 'غرب الرياض',
      ur: 'مغربی ریاض',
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

export const ALL_RIYADH_NEIGHBORHOODS = [
  // North Riyadh (18)
  { id: 'al-malqa', zoneId: 'north', dedicatedSlug: 'al-malqa', name: { en: 'Al Malqa', ar: 'الملقا', ur: 'الملقا' } },
  { id: 'al-yasmin', zoneId: 'north', dedicatedSlug: 'al-yasmin', name: { en: 'Al Yasmin', ar: 'الياسمين', ur: 'الیاسمین' } },
  { id: 'al-narjis', zoneId: 'north', dedicatedSlug: 'al-narjis', name: { en: 'Al Narjis', ar: 'النرجس', ur: 'النرجس' } },
  { id: 'al-sahafa', zoneId: 'north', dedicatedSlug: 'al-sahafa', name: { en: 'Al Sahafa', ar: 'الصحافة', ur: 'الصحافہ' } },
  { id: 'hittin', zoneId: 'north', dedicatedSlug: 'hittin', name: { en: 'Hittin', ar: 'حطين', ur: 'حطین' } },
  { id: 'al-aqiq', zoneId: 'north', dedicatedSlug: 'al-aqiq', name: { en: 'Al Aqiq', ar: 'العقيق', ur: 'العقیق' } },
  { id: 'al-ghadir', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Ghadir', ar: 'الغدير', ur: 'الغدیر' } },
  { id: 'al-muruj', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Muruj', ar: 'المروج', ur: 'المروج' } },
  { id: 'al-masif', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Masif', ar: 'المصيف', ur: 'المصیف' } },
  { id: 'al-taawun', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Taawun', ar: 'التعاون', ur: 'التعاون' } },
  { id: 'al-izdihar', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Izdihar', ar: 'الازدهار', ur: 'الازدھار' } },
  { id: 'al-wadi', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Wadi', ar: 'الوادي', ur: 'الوادی' } },
  { id: 'al-falah', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Falah', ar: 'الفلاح', ur: 'الفلاح' } },
  { id: 'al-nafal', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Nafal', ar: 'النفل', ur: 'النفل' } },
  { id: 'al-rabi', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Rabi', ar: 'الربيع', ur: 'الربیع' } },
  { id: 'al-qirawan', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Qirawan', ar: 'القيروان', ur: 'القیروان' } },
  { id: 'al-arid', zoneId: 'north', dedicatedSlug: null, name: { en: 'Al Arid', ar: 'العارض', ur: 'العارض' } },
  { id: 'banban', zoneId: 'north', dedicatedSlug: null, name: { en: 'Banban', ar: 'بنبان', ur: 'بنبان' } },

  // Central Riyadh (19)
  { id: 'al-olaya', zoneId: 'central', dedicatedSlug: 'al-olaya', name: { en: 'Al Olaya', ar: 'العليا', ur: 'العلیا' } },
  { id: 'al-sulaimaniyah', zoneId: 'central', dedicatedSlug: 'al-sulaimaniyah', name: { en: 'Al Sulaimaniyah', ar: 'السليمانية', ur: 'السلیمانیہ' } },
  { id: 'al-wurud', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Wurud', ar: 'الورود', ur: 'الورود' } },
  { id: 'al-rahmaniyah', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Rahmaniyah', ar: 'الرحمانية', ur: 'الرحمانیہ' } },
  { id: 'al-muhammadiyyah', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Muhammadiyyah', ar: 'المحمدية', ur: 'المحمدیہ' } },
  { id: 'al-mathar-al-shamali', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Mathar Al Shamali', ar: 'المعذر الشمالي', ur: 'المعذر الشمالی' } },
  { id: 'al-murabba', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Murabba', ar: 'المربع', ur: 'المربع' } },
  { id: 'al-malaz', zoneId: 'central', dedicatedSlug: 'al-malaz', name: { en: 'Al Malaz', ar: 'الملز', ur: 'الملز' } },
  { id: 'al-futah', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Futah', ar: 'الفوطة', ur: 'الفوطہ' } },
  { id: 'al-batha', zoneId: 'central', dedicatedSlug: null, name: { en: "Al Bat'ha", ar: 'البطحاء', ur: 'البطحاء' } },
  { id: 'al-wizarat', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Wizarat', ar: 'الوزارات', ur: 'الوزارات' } },
  { id: 'al-zahraa', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Zahraa', ar: 'الزهراء', ur: 'الزھراء' } },
  { id: 'al-jarir', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Jarir', ar: 'جرير', ur: 'جریر' } },
  { id: 'al-rabwah', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Rabwah', ar: 'الربوة', ur: 'الربوہ' } },
  { id: 'al-safa', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Safa', ar: 'الصفا', ur: 'الصفا' } },
  { id: 'al-muaiqiliyah', zoneId: 'central', dedicatedSlug: null, name: { en: 'Al Muaiqiliyah', ar: 'المعيقلية', ur: 'المعیقلیہ' } },
  { id: 'king-abdullah-district', zoneId: 'central', dedicatedSlug: null, name: { en: 'King Abdullah District', ar: 'حي الملك عبدالله', ur: 'کنگ عبداللہ ڈسٹرکٹ' } },
  { id: 'king-fahd-district', zoneId: 'central', dedicatedSlug: null, name: { en: 'King Fahd District', ar: 'حي الملك فهد', ur: 'کنگ فہد ڈسٹرکٹ' } },
  { id: 'king-salman-district', zoneId: 'central', dedicatedSlug: null, name: { en: 'King Salman District', ar: 'حي الملك سلمان', ur: 'کنگ سلمان ڈسٹرکٹ' } },

  // East Riyadh (23)
  { id: 'al-rawdah', zoneId: 'east', dedicatedSlug: 'al-rawdah', name: { en: 'Al Rawdah', ar: 'الروضة', ur: 'الروضہ' } },
  { id: 'al-hamra', zoneId: 'east', dedicatedSlug: 'al-hamra', name: { en: 'Al Hamra', ar: 'الحمراء', ur: 'الحمراء' } },
  { id: 'qurtubah', zoneId: 'east', dedicatedSlug: 'qurtubah', name: { en: 'Qurtubah', ar: 'قرطبة', ur: 'قرطبہ' } },
  { id: 'al-yarmouk', zoneId: 'east', dedicatedSlug: 'al-yarmouk', name: { en: 'Al Yarmouk', ar: 'اليرموك', ur: 'الیرموک' } },
  { id: 'al-munsiyah', zoneId: 'east', dedicatedSlug: 'al-munsiyah', name: { en: 'Al Munsiyah', ar: 'المونسية', ur: 'المونسیہ' } },
  { id: 'gharnatah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Gharnatah', ar: 'غرناطة', ur: 'غرناطہ' } },
  { id: 'al-shuhada', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Shuhada', ar: 'الشهداء', ur: 'الشھداء' } },
  { id: 'al-quds', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Quds', ar: 'القدس', ur: 'القدس' } },
  { id: 'al-nahdah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Nahdah', ar: 'النهضة', ur: 'النھضہ' } },
  { id: 'al-khaleej', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Khaleej', ar: 'الخليج', ur: 'الخلیج' } },
  { id: 'al-andalus', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Andalus', ar: 'الأندلس', ur: 'الاندلس' } },
  { id: 'al-fayha', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Fayha', ar: 'الفيحاء', ur: 'الفیحاء' } },
  { id: 'al-salam', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Salam', ar: 'السلام', ur: 'السلام' } },
  { id: 'al-manar', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Manar', ar: 'المنار', ur: 'المنار' } },
  { id: 'al-naseem-al-sharqi', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Naseem Al Sharqi', ar: 'النسيم الشرقي', ur: 'النسیم الشرقی' } },
  { id: 'al-naseem-al-gharbi', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Naseem Al Gharbi', ar: 'النسيم الغربي', ur: 'النسیم الغربی' } },
  { id: 'al-nadheem', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Nadheem', ar: 'النظيم', ur: 'النظیم' } },
  { id: 'al-rimal', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Rimal', ar: 'الرمال', ur: 'الرمال' } },
  { id: 'al-janadriyah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Janadriyah', ar: 'الجنادرية', ur: 'الجنادریہ' } },
  { id: 'al-maizilah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Maizilah', ar: 'المعيزلة', ur: 'المعیزلہ' } },
  { id: 'ishbiliyah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Ishbiliyah', ar: 'إشبيلية', ur: 'اشبیلیہ' } },
  { id: 'al-qadisiyah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Qadisiyah', ar: 'القادسية', ur: 'القادسیہ' } },
  { id: 'al-saadah', zoneId: 'east', dedicatedSlug: null, name: { en: 'Al Saadah', ar: 'السعادة', ur: 'السعادہ' } },

  // West & Northwest Riyadh (13)
  { id: 'al-khuzama', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Khuzama', ar: 'الخزامى', ur: 'الخزامى' } },
  { id: 'diplomatic-quarter', zoneId: 'west', dedicatedSlug: null, name: { en: 'Diplomatic Quarter', ar: 'الحي الدبلوماسي', ur: 'ڈپلومیٹک کوارٹر' } },
  { id: 'al-nakheel', zoneId: 'west', dedicatedSlug: 'al-nakheel', name: { en: 'Al Nakheel', ar: 'النخيل', ur: 'النخیل' } },
  { id: 'umm-al-hamam', zoneId: 'west', dedicatedSlug: null, name: { en: 'Umm Al Hamam', ar: 'أم الحمام', ur: 'ام الحمام' } },
  { id: 'al-raed', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Raed', ar: 'الرائد', ur: 'الرائد' } },
  { id: 'al-sharafiyah', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Sharafiyah', ar: 'الشرفية', ur: 'الشرفیہ' } },
  { id: 'irqah', zoneId: 'west', dedicatedSlug: null, name: { en: 'Irqah', ar: 'عرقة', ur: 'عرقہ' } },
  { id: 'dhahrat-laban', zoneId: 'west', dedicatedSlug: 'dhahrat-laban', name: { en: 'Dhahrat Laban', ar: 'ظهرة لبن', ur: 'ظہرہ لبن' } },
  { id: 'tuwaiq', zoneId: 'west', dedicatedSlug: null, name: { en: 'Tuwaiq', ar: 'طويق', ur: 'طویق' } },
  { id: 'al-uraija', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Uraija', ar: 'العريجاء', ur: 'العریجاء' } },
  { id: 'al-suwaidi', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Suwaidi', ar: 'السويدي', ur: 'السویدی' } },
  { id: 'al-badiah', zoneId: 'west', dedicatedSlug: null, name: { en: "Al Badi'ah", ar: 'البديعة', ur: 'البدیعہ' } },
  { id: 'al-hazm', zoneId: 'west', dedicatedSlug: null, name: { en: 'Al Hazm', ar: 'الحزم', ur: 'الحزم' } },

  // South & Southeast Riyadh (12)
  { id: 'al-shifa', zoneId: 'south', dedicatedSlug: 'al-shifa', name: { en: 'Al Shifa', ar: 'الشفا', ur: 'الشفا' } },
  { id: 'al-aziziyah', zoneId: 'south', dedicatedSlug: 'al-aziziyah', name: { en: 'Al Aziziyah', ar: 'العزيزية', ur: 'العزیزیہ' } },
  { id: 'al-mansourah', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Mansourah', ar: 'المنصورة', ur: 'المنصورہ' } },
  { id: 'al-dar-al-baida', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Dar Al Baida', ar: 'الدار البيضاء', ur: 'الدار البیضاء' } },
  { id: 'badr', zoneId: 'south', dedicatedSlug: null, name: { en: 'Badr', ar: 'بدر', ur: 'بدر' } },
  { id: 'al-marwah', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Marwah', ar: 'المروة', ur: 'المروہ' } },
  { id: 'al-iskan', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Iskan', ar: 'الإسكان', ur: 'الاسکان' } },
  { id: 'al-fawaz', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Fawaz', ar: 'الفواز', ur: 'الفواز' } },
  { id: 'al-sulay', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Sulay', ar: 'السلي', ur: 'السلی' } },
  { id: 'al-jazirah', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Jazirah', ar: 'الجزيرة', ur: 'الجزیرہ' } },
  { id: 'al-khalidiyah', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Khalidiyah', ar: 'الخالدية', ur: 'الخالدیہ' } },
  { id: 'al-faisaliyah', zoneId: 'south', dedicatedSlug: null, name: { en: 'Al Faisaliyah', ar: 'الفيصلية', ur: 'الفیصلیہ' } },
];

export const allRiyadhNeighborhoodsByZone = ALL_RIYADH_ZONES.map((zone) => ({
  ...zone,
  neighborhoods: ALL_RIYADH_NEIGHBORHOODS.filter((n) => n.zoneId === zone.id),
}));

export const ADDITIONAL_RIYADH_AREA_NAMES = ALL_RIYADH_NEIGHBORHOODS.filter(
  (n) => !n.dedicatedSlug
).map((n) => n.name.en);
