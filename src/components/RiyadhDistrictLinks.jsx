import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { districtsByZone } from '../data/riyadhDistricts';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Zone-grouped internal linking grid for all 18 Riyadh districts.
 * Anchor text format: `نقل عفش {districtAr} ({districtEn})`
 */
export default function RiyadhDistrictLinks({ className = '' }) {
  const { lang, getLocalizedPath } = useLanguage();

  const heading =
    lang === 'ar'
      ? 'جميع أحياء الرياض المشمولة بخدمة نقل العفش (18 حياً)'
      : lang === 'ur'
        ? 'ریاض کے تمام 18 علاقے جہاں ہماری موونگ سروس دستیاب ہے'
        : 'All 18 Riyadh Districts Covered by Our Moving Fleet';

  return (
    <section className={`bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 ${className}`}>
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-9 h-9 rounded-xl bg-brand-gold/20 text-brand-gold-dark flex items-center justify-center shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{heading}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {districtsByZone.map((zone) => (
          <div
            key={zone.id}
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs"
          >
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-navy mb-3 pb-2 border-b border-slate-100">
              {zone.label[lang] || zone.label.en} ({zone.districts.length})
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {zone.districts.map((district) => (
                <li key={district.slug}>
                  <Link
                    to={getLocalizedPath(`/districts/${district.slug}`)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-amber-50 hover:text-brand-navy border border-slate-200/70 hover:border-brand-gold/60 transition-all"
                  >
                    <span className="text-brand-gold-dark shrink-0">•</span>
                    <span className="truncate">
                      نقل عفش {district.name.ar} ({district.name.en})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
