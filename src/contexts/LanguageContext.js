'use client';
import React, { createContext, useContext, useState, useMemo } from 'react';
import heTranslations from '@/lib/translations/he.json';
import enTranslations from '@/lib/translations/en.json';
import { setInlineLang, trInline } from '@/i18n/inline';

const LanguageContext = createContext(null);

function getNestedValue(obj, path) {
  if (!path) return undefined;
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

// The English / translated wizard states add-on prices in shekels (en.json is a copy of the Hebrew plan texts). Outside Hebrew every
// price is shown in US dollars at the same 3.5 rate as the plan prices (179 -> $51 ...), for the plan / number / pricing texts only.
const USD_KEYS = /^(planSelection|simSelection|pricing|onboarding)\./;
const toUsd = (n) => {
  const v = n / 3.5;
  if (v >= 10) return `$${Math.round(v).toLocaleString('en-US')}`;
  if (v >= 1) return `$${v.toFixed(2).replace(/\.00$/, '')}`;
  return `$${v.toFixed(3)}`;
};
// "1,000 ₪149": a number followed by "₪<digits>" is a quantity, not a price - only the number after ₪ is converted.
const SHEKEL_PRICE = /₪\s?(\d[\d,]*(?:\.\d+)?)|(\d[\d,]*(?:\.\d+)?)\s?₪(?!\s?\d)/g;
const shekelToUsd = (v) => {
  if (typeof v === 'string') return v.replace(SHEKEL_PRICE, (_, a, b) => toUsd(Number(String(a || b).replace(/,/g, ''))));
  return Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? shekelToUsd(x) : x)) : v;
};
export function LanguageProvider({ children, defaultLanguage = 'he' }) {
  const [currentLanguage, setCurrentLanguage] = useState(defaultLanguage);
  // Optional translated UI (es / pt / ar) on top of the English UI - set from ?ui= by LangSync. null = plain Hebrew / English.
  const [uiLang, setUiLang] = useState(null);
  const activeUi = currentLanguage === 'en' ? uiLang : null;
  setInlineLang(activeUi);

  const translations = useMemo(
    () => (currentLanguage === 'he' ? heTranslations : enTranslations),
    [currentLanguage]
  );

  const interpolate = (str, params) => {
    if (!params || typeof str !== 'string') return str;
    return str.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? params[k] : `{${k}}`));
  };

  const localize = (v) => {
    if (!activeUi) return v;
    if (typeof v === 'string') return trInline(v);
    return Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? trInline(x) : x)) : v;
  };

  const t = (key, params) => {
    const value = getNestedValue(translations, key);
    const money = (v) => (currentLanguage !== 'he' && USD_KEYS.test(key) ? shekelToUsd(v) : v);
    if (value !== undefined && (typeof value === 'string' || Array.isArray(value))) return interpolate(money(localize(value)), params);
    // fallback to English (global default)
    const enFallback = getNestedValue(enTranslations, key);
    if (enFallback !== undefined && (typeof enFallback === 'string' || Array.isArray(enFallback))) return interpolate(money(localize(enFallback)), params);
    return key;
  };

  // Layout direction. Text choices must use (isRTL && isHebrewUi()) so that Arabic gets Arabic text, not Hebrew.
  const isRTL = currentLanguage === 'he' || activeUi === 'ar';

  const getCurrency = () => (currentLanguage === 'he' ? 'ILS' : 'USD');
  const getCurrencySymbol = () => (currentLanguage === 'he' ? '₪' : '$');
  const getExchangeRate = () => 3.5;
  // Monthly base prices, keyed by the plan's name: Growth / Pro / Business.
  const getPlanPrices = () => {
    if (currentLanguage === 'he') {
      return { Growth: 179, Pro: 359, Business: 645, sim: 35 };
    }
    return { Growth: 51, Pro: 103, Business: 184, sim: 10 };
  };

  const value = {
    t,
    currentLanguage,
    setCurrentLanguage,
    uiLang: activeUi,
    setUiLang,
    isRTL,
    language: currentLanguage,
    getCurrency,
    getCurrencySymbol,
    getExchangeRate,
    getPlanPrices,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Fallback for components used outside provider — Hebrew defaults (Israel is the primary audience).
    const t = (key, params) => {
      const value = getNestedValue(heTranslations, key);
      const resolved = (value && (typeof value === 'string' || Array.isArray(value))) ? value : key;
      if (params && typeof resolved === 'string') return resolved.replace(/\{(\w+)\}/g, (_, k) => params[k] !== undefined ? params[k] : `{${k}}`);
      return resolved;
    };
    return {
      t,
      currentLanguage: 'he',
      isRTL: true,
      language: 'he',
      setCurrentLanguage: () => {},
      getCurrency: () => 'ILS',
      getCurrencySymbol: () => '₪',
      getExchangeRate: () => 3.5,
      getPlanPrices: () => ({ Growth: 179, Pro: 359, Business: 645, sim: 35 }),
    };
  }
  return ctx;
}

export default LanguageContext;
