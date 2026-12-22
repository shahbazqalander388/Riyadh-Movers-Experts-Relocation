import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { translations } from '../data/translations';
import {
  getDirForLang,
  getLangFromPath,
  getLocalizedPath as buildLocalizedPath,
  isRtlLang,
} from '../utils/i18nRouting';

export function useLanguage() {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const lang = getLangFromPath(pathname);
  const isArabic = lang === 'ar';
  const isUrdu = lang === 'ur';
  const isRtl = isRtlLang(lang);
  const dir = getDirForLang(lang);

  // Synchronize HTML attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const getLocalizedPath = (path, targetLang = lang) => {
    return buildLocalizedPath(path, targetLang);
  };

  const getLangSwitchPath = (targetLang) => {
    return `${buildLocalizedPath(pathname, targetLang)}${location.search}${location.hash}`;
  };

  const getOppositeLangPath = () => {
    const nextLang = lang === 'en' ? 'ar' : 'en';
    return getLangSwitchPath(nextLang);
  };

  const switchLanguage = (newLang) => {
    if (newLang === lang) return;
    navigate(getLangSwitchPath(newLang));
  };

  // Fallback gracefully to English translations if Urdu key is not yet defined
  const t = translations[lang] || translations.en;

  return {
    lang,
    dir,
    isArabic,
    isUrdu,
    isRtl,
    t,
    getLocalizedPath,
    getLangSwitchPath,
    getOppositeLangPath,
    switchLanguage,
  };
}
