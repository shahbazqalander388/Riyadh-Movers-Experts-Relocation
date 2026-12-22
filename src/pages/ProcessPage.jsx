import { CheckCircle2, ClipboardCheck, Package, Truck, Wrench, MessageCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getPageSeo } from '../seo/seoConfig';
import { buildWebPageSchema, buildFaqSchema } from '../seo/schemas';
import { getCanonicalUrl } from '../utils/i18nRouting';
import Breadcrumbs from '../components/Breadcrumbs';
import PageSeo from '../components/PageSeo';
import WhatsAppButton from '../components/WhatsAppButton';
import CallButton from '../components/CallButton';
import RiyadhDistrictLinks from '../components/RiyadhDistrictLinks';

const STEPS_DATA = {
  en: {
    badge: 'How We Work',
    title: 'Our 5-Step Moving Process in Riyadh',
    subtitle:
      'Every residential, villa, and commercial move follows a disciplined workflow designed for zero damage and on-time completion.',
    steps: [
      {
        num: '01',
        icon: MessageCircle,
        title: 'Instant Quote & Scheduling',
        desc: 'Share your pickup/drop-off districts and furniture photos via WhatsApp or phone for an upfront SAR estimate within 5 minutes.',
      },
      {
        num: '02',
        icon: Wrench,
        title: 'Skilled Furniture Dismantling',
        desc: 'Certified carpenters safely dismantle IKEA, Italian, and custom bedroom sets, wardrobes, dining tables, and kitchens.',
      },
      {
        num: '03',
        icon: Package,
        title: 'Multi-Layer Bubble & Carton Packing',
        desc: 'Every item is wrapped using high-density air bubble wrap, 5-layer corrugated cartons, stretch film, and corner guards.',
      },
      {
        num: '04',
        icon: Truck,
        title: 'Enclosed Dina Truck Transport',
        desc: 'Balanced loading with heavy moving blankets and tie-down straps inside clean, dust-free enclosed Dina moving trucks.',
      },
      {
        num: '05',
        icon: ClipboardCheck,
        title: 'Reassembly & Final Walkthrough',
        desc: 'Room-by-room placement, full furniture reassembly, leveling, and final checklist inspection before handover.',
      },
    ],
    ctaTitle: 'Ready to Schedule Your Move?',
    ctaDesc: 'Contact our 24/7 dispatch coordinator for fast Dina truck arrival across all 18 Riyadh districts.',
    homeLabel: 'Home',
    crumbLabel: 'Moving Process',
  },
  ar: {
    badge: 'منهجية العمل',
    title: 'خطوات نقل العفش المنظمة في الرياض',
    subtitle:
      'تتبع كل عملية نقل منازل أو فلل أو مكاتب خطة عمل مدروسة لضمان سلامة الأثاث والالتزام التام بالمواعيد.',
    steps: [
      {
        num: '01',
        icon: MessageCircle,
        title: 'تسعيرة فورية وحجز الموعد',
        desc: 'أرسل موقعك وصور الأثاث عبر واتساب أو الهاتف لتحصل على عرض سعر واضح بالريال السعودي خلال 5 دقائق.',
      },
      {
        num: '02',
        icon: Wrench,
        title: 'فك الأثاث بواسطة نجارين محترفين',
        desc: 'فك غرف النوم الإيطالية والتركية وأثاث ايكيا والمطابخ والدواليب بأدوات احترافية بدون أي خدوش.',
      },
      {
        num: '03',
        icon: Package,
        title: 'تغليف بابلز وكرتون متعدد الطبقات',
        desc: 'تغليف شامل بالفقاعات الهوائية والكراتين المقواة 5 طبقات وأغشية الستريتش وحماية الزوايا.',
      },
      {
        num: '04',
        icon: Truck,
        title: 'نقل آمن بدينا مغلقة ومبطنة',
        desc: 'تحميل متوازن مع بطانيات حماية وأحزمة تثبيت داخل شاحنات دينا مغلقة تحمي العفش من الغبار والحرارة.',
      },
      {
        num: '05',
        icon: ClipboardCheck,
        title: 'التركيب والترتيب والتسليم النهائي',
        desc: 'وضع كل قطعة في غرفتها المخصصة وإعادة تركيب غرف النوم وفحص الجودة النهائي قبل التسليم.',
      },
    ],
    ctaTitle: 'هل أنت مستعد لحجز موعد النقل؟',
    ctaDesc: 'تواصل معنا على مدار 24 ساعة لإرسال أقرب دينا نقل عفش إلى حيك في الرياض.',
    homeLabel: 'الرئيسية',
    crumbLabel: 'خطوات النقل',
  },
  ur: {
    badge: 'ہمارا طریقہ کار',
    title: 'ریاض میں ہمارا 5 مرحلوں کا موونگ پروسس',
    subtitle:
      'ہر رہائشی، ولا اور کمرشل شفٹنگ ایک منظم طریقہ کار کے تحت مکمل کی جاتی ہے تاکہ آپ کا سامان محفوظ اور وقت پر پہنچے۔',
    steps: [
      {
        num: '01',
        icon: MessageCircle,
        title: 'فوری کوٹیشن اور بکنگ',
        desc: 'واٹس ایپ یا فون پر لوکیشن اور فرنیچر کی تصاویر شیئر کریں اور 5 منٹ میں واضح ریال کوٹیشن حاصل کریں۔',
      },
      {
        num: '02',
        icon: Wrench,
        title: 'ماہر فرنیچر ڈس اسمبلنگ',
        desc: 'اکییا، ترکی اور اطالوی بیڈروم سیٹس، الماریوں اور کچن کی ماہر کارپینٹرز کے ذریعے محفوظ ڈس اسمبلنگ۔',
      },
      {
        num: '03',
        icon: Package,
        title: 'ملٹی لیئر ببل اور کارٹن پیکنگ',
        desc: 'ہر چیز کو ببل ریپ، 5 لیئر مضبوط کارٹنز، اسٹریچ فلم اور کارنر گارڈز سے محفوظ پیک کیا جاتا ہے۔',
      },
      {
        num: '04',
        icon: Truck,
        title: 'بند ڈینا ٹرک ٹرانسپورٹ',
        desc: 'دھول اور گرمی سے محفوظ بند ڈینا ٹرکوں میں حفاظتی کمبلوں اور بیلٹس کے ساتھ متوازن لوڈنگ۔',
      },
      {
        num: '05',
        icon: ClipboardCheck,
        title: 'اسمبلنگ اور حتمی معائنہ',
        desc: 'ہر کمرے میں سامان کی ترتیب، مکمل فرنیچر فکسنگ اور حوالگی سے قبل حتمی جانچ پڑتال۔',
      },
    ],
    ctaTitle: 'اپنی شفٹنگ شیڈول کرنے کے لیے تیار ہیں؟',
    ctaDesc: 'ریاض کے تمام 18 علاقوں میں تیز ڈینا ٹرک سروس کے لیے 24/7 ہم سے رابطہ کریں۔',
    homeLabel: 'ہوم',
    crumbLabel: 'موونگ طریقہ کار',
  },
};

export default function ProcessPage() {
  const { lang, getLocalizedPath } = useLanguage();
  const content = STEPS_DATA[lang] || STEPS_DATA.en;
  const seo = getPageSeo('process', lang);
  const canonicalUrl = getCanonicalUrl('/process', lang);

  const breadcrumbs = [
    { name: content.homeLabel, url: getLocalizedPath('/') },
    { name: content.crumbLabel, url: getLocalizedPath('/process') },
  ];

  const pageSchema = [
    buildWebPageSchema({
      type: 'WebPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      lang,
    }),
    buildFaqSchema(
      content.steps.map((s) => ({ q: `${s.num}. ${s.title}`, a: s.desc })),
      canonicalUrl
    ),
  ];

  return (
    <div className="py-8 sm:py-12">
      <PageSeo
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        breadcrumbs={breadcrumbs}
        schema={pageSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs items={[{ label: content.crumbLabel }]} />

        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100/80 text-brand-gold-dark border border-amber-200 inline-block mb-3">
            {content.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {content.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-gold/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-brand-gold-dark flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-extrabold text-slate-200">{step.num}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{content.crumbLabel} — {step.num}/05</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-brand-navy-dark via-brand-navy to-slate-900 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">{content.ctaTitle}</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">{content.ctaDesc}</p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <WhatsAppButton size="lg" />
            <CallButton size="lg" variant="white" />
          </div>
        </div>

        <RiyadhDistrictLinks />
      </div>
    </div>
  );
}
