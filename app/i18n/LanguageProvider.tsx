'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { dict, type Lang } from './dict';

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof dict)[Lang];
};

const LanguageContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: dict.en });

const STORAGE_KEY = 'lang';

/** Holds the site language (English or Portuguese), remembered between visits. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  // On first load: use the saved choice, otherwise the browser language.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') {
      setLangState(saved);
    } else if (navigator.language?.toLowerCase().startsWith('pt')) {
      setLangState('pt');
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  return <LanguageContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
