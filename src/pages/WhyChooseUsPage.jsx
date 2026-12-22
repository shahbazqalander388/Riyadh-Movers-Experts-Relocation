import { ShieldCheck, Clock, Truck, Users, BadgeDollarSign, Wrench } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getPageSeo } from '../seo/seoConfig';
import { buildWebPageSchema } from '../seo/schemas';
import { getCanonicalUrl } from '../utils/i18nRouting';
import Breadcrumbs from '../components/Breadcrumbs';
import PageSeo from '../components/PageSeo';
import WhatsAppButton from '../components/WhatsAppButton';
import CallButton from '../components/CallButton';
import RiyadhDistrictLinks from '../components/RiyadhDistrictLinks';

const WHY_DATA = {
  en: {
    badge: 'Our Advantage',
    title: 'Why Choose Riyadh Movers Experts?',
    subtitle:
      'From luxury villas in North Riyadh to corporate offices along King Fahd Road, we combine skilled crews, protective packing, and enclosed Dina trucks.',
    reasons: [
      {
        icon: Clock,
        title: '24/7 Rapid Dispatch',
        desc: 'Enclosed Dina trucks stationed across North, East, Central, West, and South Riyadh for 20–30 minute arrival.',
      },
      {
        icon: Wrench,
        title: 'Certified Furniture Carpenters',
        desc: 'Specialists in dismantling and reassembling IKEA, Turkish, Italian, and custom bedroom sets and kitchens.',
      },
      {
        icon: ShieldCheck,
        title: 'Multi-Layer Protection',
        desc: 'High-density air bubble wrap, 5-ply corrugated cartons, moving blankets, and edge guards for zero damage.',
      },
      {
        icon: Truck,
        title: 'Clean Enclosed Dina Fleet',
        desc: 'Padded, dust-proof, heat-shielded trucks with tie-down straps to protect furniture across Riyadh highways.',
      },
      {
        icon: BadgeDollarSign,
        title: 'Transparent SAR Pricing',
        desc: 'Upfront written quotes via WhatsApp before dispatch with zero hidden charges or surprise add-ons.',
      },
      {
        icon: Users,
        title: 'Multilingual Support (EN / AR / UR)',
        desc: 'Direct coordination in English, Arabic, and Urdu for smooth, stress-free moving communication.',
      },
    ],
    ctaTitle: 'Book Your Trusted Riyadh Moving Crew Today',
    homeLabel: 'Home',
    crumbLabel: 'Why Choose Us',
  },
  ar: {
    badge: 'مميزاتنا',
    title: 'لماذا تختار شركة خبراء نقل وتغليف الأثاث بالرياض؟',
    subtitle:
      'من الفلل الفاخرة في شمال الرياض إلى المكاتب التجارية على طريق الملك فهد، نجمع بين العمالة المدربة والتغليف الآمن وأسطول الدينا المغلق.',
    reasons: [
      {
        icon: Clock,
        title: 'خدمة متواصلة 24/7 ووصول سريع',
        desc: 'شاحنات دينا مغلقة موزعة في شمال وشرق ووسط وغرب وجنوب الرياض لضمان وصول سريع خلال 20 إلى 30 دقيقة.',
      },
      {
        icon: Wrench,
        title: 'نجارون معتمدون لفك وتركيب الأثاث',
        desc: 'خبرة في فك وتركيب غرف نوم ايكيا والإيطالية والتركية والمطابخ والدواليب بدقة تامة.',
      },
      {
        icon: ShieldCheck,
        title: 'حماية وتغليف متعدد الطبقات',
        desc: 'رولات بابلز هوائي وكراتين مقواة 5 طبقات وبطانيات حماية لضمان نقل خالٍ من الخدوش.',
      },
      {
        icon: Truck,
        title: 'أسطول دينا مغلقة ونظيفة',
        desc: 'شاحنات مبطنة ومحمية من الغبار والحرارة ومزودة بأحزمة تثبيت داخلية.',
      },
      {
        icon: BadgeDollarSign,
        title: 'أسعار شفافة بالريال السعودي',
        desc: 'تسعيرة واضحة ومباشرة عبر واتساب قبل التحرك بدون أي رسوم خفية.',
      },
      {
        icon: Users,
        title: 'دعم متعدد اللغات (عربي / إنجليزي / أردو)',
        desc: 'تواصل سهل ومباشر مع فريق التنسيق بالعربية والإنجليزية والأردية لراحة تامة.',
      },
    ],
    ctaTitle: 'احجز فريق النقل الموثوق في الرياض الآن',
    homeLabel: 'الرئيسية',
    crumbLabel: 'لماذا تختارنا',
  },
  ur: {
    badge: 'ہماری خصوصیات',
    title: 'ریاض موورز ایکسپرٹس کو کیوں منتخب کریں؟',
    subtitle:
      'شمالی ریاض کے ولاز سے لے کر کنگ فہد روڈ کے دفاتر تک، ہم ماہر ٹیم، حفاظتی پیکنگ اور بند ڈینا ٹرکس فراہم کرتے ہیں۔',
    reasons: [
      {
        icon: Clock,
        title: '24/7 تیز ڈسپیچ سروس',
        desc: 'شمالی، مشرقی، وسطی، مغربی اور جنوبی ریاض میں 20 سے 30 منٹ میں ڈینا ٹرک کی آمد۔',
      },
      {
        icon: Wrench,
        title: 'ماہر فرنیچر کارپینٹرز',
        desc: 'اکییا، ترکی اور اطالوی بیڈروم سیٹس اور کچن کی محفوظ ڈس اسمبلنگ اور اسمبلنگ۔',
      },
      {
        icon: ShieldCheck,
        title: 'ملٹی لیئر حفاظتی پیکنگ',
        desc: 'ببل ریپ، 5 لیئر کارٹنز، حفاظتی کمبل اور کارنر گارڈز کے ساتھ صفر نقصان کی یقین دہانی۔',
      },
      {
        icon: Truck,
        title: 'صاف بند ڈینا ٹرک فلیٹ',
        desc: 'دھول اور گرمی سے محفوظ، پیڈڈ اور بیلٹ والے بند ٹرک۔',
      },
      {
        icon: BadgeDollarSign,
        title: 'شفاف ریال ریٹس',
        desc: 'واٹس ایپ پر روانگی سے قبل واضح قیمت بغیر کسی پوشیدہ چارجز کے۔',
      },
      {
        icon: Users,
        title: 'تین زبانوں میں سپورٹ (EN / AR / UR)',
        desc: 'آسان اور واضح رابطے کے لیے انگریزی، عربی اور اردو میں مکمل مدد۔',
      },
    ],
    ctaTitle: 'آج ہی اپنی قابلِ اعتماد موونگ ٹیم بک کریں',
    homeLabel: 'ہوم',
    crumbLabel: 'ہمیں کیوں منتخب کریں',
  },
};

export default function WhyChooseUsPage() {
  const { lang, getLocalizedPath } = useLanguage();
  const content = WHY_DATA[lang] || WHY_DATA.en;
  const seo = getPageSeo('whyChooseUs', lang);
  const canonicalUrl = getCanonicalUrl('/why-choose-us', lang);

  const breadcrumbs = [
    { name: content.homeLabel, url: getLocalizedPath('/') },
    { name: content.crumbLabel, url: getLocalizedPath('/why-choose-us') },
  ];

  const pageSchema = buildWebPageSchema({
    type: 'WebPage',
    name: seo.title,
    description: seo.description,
    url: canonicalUrl,
    lang,
  });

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
          {content.reasons.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-brand-gold/50 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-brand-gold-dark flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-brand-navy-dark via-brand-navy to-slate-900 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">{content.ctaTitle}</h2>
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
