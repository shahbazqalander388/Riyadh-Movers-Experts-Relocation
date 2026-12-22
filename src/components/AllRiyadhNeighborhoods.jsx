import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, ArrowUpRight } from 'lucide-react';
import {
  ALL_RIYADH_NEIGHBORHOODS,
  allRiyadhNeighborhoodsByZone,
} from '../data/riyadhAllNeighborhoods';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Displays all 85 major Riyadh neighborhoods across 5 zones in EN, AR, and UR.
 * - Links the 18 neighborhoods with dedicated pages directly to `/districts/:slug`.
 * - Renders the remaining 67 neighborhoods as clean semantic labels (no doorway pages,
 *   no broken URLs, zero cannibalization).
 */
export default function AllRiyadhNeighborhoods({ className = '' }) {
  const { lang, getLocalizedPath } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeZone, setActiveZone] = useState('all');

  const copy = useMemo(() => {
    if (lang === 'ar') {
      return {
        badge: 'تغطية شاملة لجميع أحياء العاصمة',
        heading: `جميع أحياء الرياض المخدومة بخدمة نقل العفش (${ALL_RIYADH_NEIGHBORHOODS.length} حياً)`,
        subtitle:
          'نصل بأسطول دينا نقل العفش وفنيي الفك والتركيب والتغليف إلى كافة أحياء شمال ووسط وشرق وغرب وجنوب الرياض على مدار 24 ساعة.',
        searchPlaceholder: 'ابحث عن اسم الحي (عربي / إنجليزي / أردو)...',
        allZones: 'جميع المناطق',
        dedicatedLabel: 'صفحة مخصصة',
        servicePrefix: 'نقل عفش',
        empty: 'لم يتم العثور على حي مطابق للبحث.',
        countLabel: (n) => `${n} حي`,
      };
    }
    if (lang === 'ur') {
      return {
        badge: 'ریاض کے تمام بڑے علاقوں میں مکمل کوریج',
        heading: `ریاض کے تمام ${ALL_RIYADH_NEIGHBORHOODS.length} علاقے جہاں ہماری موونگ سروس دستیاب ہے`,
        subtitle:
          'ہمارے ڈینا ٹرک اور ماہر کارپینٹرز شمالی، وسطی، مشرقی، مغربی اور جنوبی ریاض کے ہر علاقے میں 24/7 دستیاب ہیں۔',
        searchPlaceholder: 'علاقہ تلاش کریں (انگریزی / عربی / اردو)...',
        allZones: 'تمام زونز',
        dedicatedLabel: 'مکمل صفحہ',
        servicePrefix: 'موورز',
        empty: 'آپ کی تلاش کے مطابق کوئی علاقہ نہیں ملا۔',
        countLabel: (n) => `${n} علاقے`,
      };
    }
    return {
      badge: 'Full Riyadh Neighborhood Coverage',
      heading: `All ${ALL_RIYADH_NEIGHBORHOODS.length} Riyadh Neighborhoods We Serve`,
      subtitle:
        'Fast enclosed Dina trucks, skilled carpenters, and protective packing crews dispatched 24/7 across North, Central, East, West, and South Riyadh.',
      searchPlaceholder: 'Search neighborhood (EN / AR / UR)...',
      allZones: 'All Zones',
      dedicatedLabel: 'Dedicated Page',
      servicePrefix: 'Movers in',
      empty: 'No neighborhoods match your search.',
      countLabel: (n) => `${n} districts`,
    };
  }, [lang]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredZones = useMemo(() => {
    return allRiyadhNeighborhoodsByZone
      .filter((zone) => activeZone === 'all' || zone.id === activeZone)
      .map((zone) => ({
        ...zone,
        neighborhoods: zone.neighborhoods.filter((n) => {
          if (!normalizedQuery) return true;
          return (
            n.name.en.toLowerCase().includes(normalizedQuery) ||
            n.name.ar.toLowerCase().includes(normalizedQuery) ||
            n.name.ur.toLowerCase().includes(normalizedQuery)
          );
        }),
      }))
      .filter((zone) => zone.neighborhoods.length > 0);
  }, [activeZone, normalizedQuery]);

  const formatLabel = (n) => {
    if (lang === 'ar') return `${copy.servicePrefix} ${n.name.ar}`;
    if (lang === 'ur') return `${n.name.ur} ${copy.servicePrefix}`;
    return `${n.name.en}`;
  };

  return (
    <section
      id="all-neighborhoods"
      className={`bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 ${className}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
        <div className="space-y-2 max-w-2xl">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100/80 text-brand-gold-dark border border-amber-200 inline-block">
            {copy.badge}
          </span>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-gold/20 text-brand-gold-dark flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {copy.heading}
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{copy.subtitle}</p>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold"
          />
        </div>
      </div>

      {/* Zone filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActiveZone('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
            activeZone === 'all'
              ? 'bg-brand-navy text-white border-brand-navy'
              : 'bg-white text-slate-700 border-slate-200 hover:border-brand-gold/60'
          }`}
        >
          {copy.allZones} ({ALL_RIYADH_NEIGHBORHOODS.length})
        </button>
        {allRiyadhNeighborhoodsByZone.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => setActiveZone(zone.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
              activeZone === zone.id
                ? 'bg-brand-navy text-white border-brand-navy'
                : 'bg-white text-slate-700 border-slate-200 hover:border-brand-gold/60'
            }`}
          >
            {zone.label[lang] || zone.label.en} ({zone.neighborhoods.length})
          </button>
        ))}
      </div>

      {/* Grouped neighborhood lists */}
      {filteredZones.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center text-sm text-slate-500 border border-slate-200/80">
          {copy.empty}
        </div>
      ) : (
        <div className="space-y-5">
          {filteredZones.map((zone) => (
            <div
              key={zone.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs"
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-navy">
                  {zone.label[lang] || zone.label.en}
                </h3>
                <span className="text-xs font-semibold text-slate-500">
                  {copy.countLabel(zone.neighborhoods.length)}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {zone.neighborhoods.map((n) => {
                  const primaryText = formatLabel(n);
                  const secondaryText =
                    lang === 'en' ? n.name.ar : n.name.en;

                  if (n.dedicatedSlug) {
                    return (
                      <li key={n.id}>
                        <Link
                          to={getLocalizedPath(`/districts/${n.dedicatedSlug}`)}
                          title={`${n.name.en} — ${n.name.ar} — ${n.name.ur} (${copy.dedicatedLabel})`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-brand-navy bg-amber-50 hover:bg-brand-gold hover:text-white border border-amber-200/90 hover:border-brand-gold transition-all"
                        >
                          <span>{primaryText}</span>
                          <span className="text-[11px] font-medium opacity-75">
                            ({secondaryText})
                          </span>
                          <ArrowUpRight className="w-3 h-3 shrink-0" />
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={n.id}
                      title={`${n.name.en} — ${n.name.ar} — ${n.name.ur}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80"
                    >
                      <span className="text-brand-gold-dark">•</span>
                      <span>{primaryText}</span>
                      <span className="text-[11px] font-normal text-slate-500">
                        ({secondaryText})
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
