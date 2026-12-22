import { ShieldCheck, MessageCircle, MapPin, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { getPageSeo } from '../seo/seoConfig';
import { buildWebPageSchema } from '../seo/schemas';
import { getCanonicalUrl } from '../utils/i18nRouting';
import { companyInfo } from '../data/companyInfo';
import Breadcrumbs from '../components/Breadcrumbs';
import PageSeo from '../components/PageSeo';
import WhatsAppButton from '../components/WhatsAppButton';
import CallButton from '../components/CallButton';
import RiyadhDistrictLinks from '../components/RiyadhDistrictLinks';

const FEEDBACK_COPY = {
  en: {
    badge: 'Client Voice & Transparency',
    title: 'Customer Testimonials & Moving Experiences',
    subtitle:
      'We do not display fabricated ratings or synthetic reviews. Every completed move across Riyadh is backed by direct accountability and transparent WhatsApp support.',
    cards: [
      {
        icon: Truck,
        title: 'See Real Completed Work',
        desc: 'Browse genuine photos of our sofa wrapping, fragile glassware packing, bedroom dismantling, and enclosed Dina trucks.',
        linkLabel: 'View Work Gallery',
        to: '/gallery',
      },
      {
        icon: MapPin,
        title: 'Verified Google Location',
        desc: 'Find Riyadh Movers Experts on Google Maps along King Fahd Road, Riyadh (24.7480559, 46.7766306) and share your genuine experience.',
        linkLabel: 'Open Google Maps',
        href: 'https://www.google.com/maps?q=24.7480559,46.7766306',
      },
      {
        icon: MessageCircle,
        title: 'Share Your Move Feedback',
        desc: 'Recently relocated with us in Riyadh? Send us your feedback directly on WhatsApp or email so we can keep improving our service.',
        linkLabel: 'Send Feedback',
        to: '/contact',
      },
    ],
    ctaTitle: 'Planning a Move in Riyadh?',
    ctaDesc: 'Message us on WhatsApp or call directly for an upfront quote and punctual moving crew.',
    homeLabel: 'Home',
    crumbLabel: 'Testimonials',
  },
  ar: {
    badge: 'الشفافية والمصداقية',
    title: 'تجارب العملاء ومصداقية الخدمة',
    subtitle:
      'نحرص على المصداقية التامة ولا نعرض أي تقييمات وهمية. كل عملية نقل ننفذها في الرياض مدعومة بتواصل مباشر ومتابعة دقيقة عبر واتساب.',
    cards: [
      {
        icon: Truck,
        title: 'شاهد صور أعمالنا الحقيقية',
        desc: 'تصفح صوراً فعلية لتغليف المجالس والزجاجيات وفك وتركيب غرف النوم وتحميل سيارات دينا المغلقة.',
        linkLabel: 'تصفح معرض الأعمال',
        to: '/gallery',
      },
      {
        icon: MapPin,
        title: 'موقعنا الموثق على خرائط جوجل',
        desc: 'اعثر على شركة خبراء نقل الأثاث على خرائط جوجل (طريق الملك فهد، الرياض) وشارك تجربتك الحقيقية.',
        linkLabel: 'فتح خرائط جوجل',
        href: 'https://www.google.com/maps?q=24.7480559,46.7766306',
      },
      {
        icon: MessageCircle,
        title: 'شاركنا رأيك وتجربتك',
        desc: 'هل انتقلت معنا مؤخراً في الرياض؟ أرسل ملاحظاتك مباشرة عبر واتساب أو البريد الإلكتروني.',
        linkLabel: 'أرسل ملاحظاتك',
        to: '/contact',
      },
    ],
    ctaTitle: 'هل تخطط لنقل أثاثك في الرياض؟',
    ctaDesc: 'تواصل معنا عبر واتساب أو الهاتف للحصول على تسعيرة شفافة وفريق نقل محترف.',
    homeLabel: 'الرئيسية',
    crumbLabel: 'آراء العملاء',
  },
  ur: {
    badge: 'شفافیت اور اعتماد',
    title: 'صارفین کے تجربات اور فیڈبیک',
    subtitle:
      'ہم جعلی ریٹنگز یا بناوٹی ریویوز نہیں دکھاتے۔ ریاض میں ہماری ہر شفٹنگ شفافیت اور براہِ راست واٹس ایپ سپورٹ کے ساتھ مکمل کی جاتی ہے۔',
    cards: [
      {
        icon: Truck,
        title: 'ہمارا حقیقی کام دیکھیں',
        desc: 'صوفہ ریپنگ، نازک سامان کی پیکنگ، بیڈروم ڈس اسمبلنگ اور بند ڈینا ٹرکس کی حقیقی تصاویر دیکھیں۔',
        linkLabel: 'ورک گیلری دیکھیں',
        to: '/gallery',
      },
      {
        icon: MapPin,
        title: 'گوگل میپس پر تصدیق شدہ مقام',
        desc: 'کنگ فہد روڈ، ریاض پر ہمیں گوگل میپس پر تلاش کریں اور اپنا حقیقی تجربہ شیئر کریں۔',
        linkLabel: 'گوگل میپس کھولیں',
        href: 'https://www.google.com/maps?q=24.7480559,46.7766306',
      },
      {
        icon: MessageCircle,
        title: 'اپنی رائے شیئر کریں',
        desc: 'حال ہی میں ہمارے ساتھ شفٹنگ کی ہے؟ واٹس ایپ یا ای میل کے ذریعے اپنا فیڈبیک ضرور بھیجیں۔',
        linkLabel: 'فیڈبیک بھیجیں',
        to: '/contact',
      },
    ],
    ctaTitle: 'ریاض میں شفٹنگ کا ارادہ ہے؟',
    ctaDesc: 'شفاف قیمت اور وقت کی پابند ٹیم کے لیے واٹس ایپ یا فون پر رابطہ کریں۔',
    homeLabel: 'ہوم',
    crumbLabel: 'صارفین کے تجربات',
  },
};

export default function TestimonialsPage({ mode = 'testimonials' }) {
  const { lang, getLocalizedPath } = useLanguage();
  const content = FEEDBACK_COPY[lang] || FEEDBACK_COPY.en;
  const pageKey = mode === 'reviews' ? 'reviews' : 'testimonials';
  const seo = getPageSeo(pageKey, lang);
  const routePath = mode === 'reviews' ? '/reviews' : '/testimonials';
  const canonicalUrl = getCanonicalUrl(routePath, lang);

  const crumbLabel =
    mode === 'reviews'
      ? lang === 'ar'
        ? 'تقييمات الخدمة'
        : lang === 'ur'
          ? 'سروس ریویوز'
          : 'Reviews'
      : content.crumbLabel;

  const breadcrumbs = [
    { name: content.homeLabel, url: getLocalizedPath('/') },
    { name: crumbLabel, url: getLocalizedPath(routePath) },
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
        <Breadcrumbs items={[{ label: crumbLabel }]} />

        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100/80 text-brand-gold-dark border border-amber-200 inline-block mb-3">
            <ShieldCheck className="w-3.5 h-3.5 inline me-1" />
            {content.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {mode === 'reviews' ? seo.title.split('|')[0].trim() : content.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.cards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-brand-gold-dark flex items-center justify-center mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
                <div className="mt-6">
                  {card.href ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-bold text-brand-navy hover:text-brand-gold transition-colors"
                    >
                      {card.linkLabel} →
                    </a>
                  ) : (
                    <Link
                      to={getLocalizedPath(card.to)}
                      className="inline-flex items-center text-sm font-bold text-brand-navy hover:text-brand-gold transition-colors"
                    >
                      {card.linkLabel} →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-brand-navy-dark via-brand-navy to-slate-900 rounded-3xl p-8 sm:p-10 text-white text-center space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">{content.ctaTitle}</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">{content.ctaDesc}</p>
          <p className="text-xs text-slate-400">
            Email: {companyInfo.email} • Phone: {companyInfo.phone}
          </p>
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
