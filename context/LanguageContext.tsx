
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from '../lib/translations';

type LanguageCode = 'en' | 'es' | 'ar' | 'de' | 'it' | 'ru' | 'ja' | 'zh';

interface Language {
  code: LanguageCode;
  name: string;
  dir: 'ltr' | 'rtl';
}

export const languages: Language[] = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'it', name: 'Italiano', dir: 'ltr' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'zh', name: '中文 (简体)', dir: 'ltr' },
];

type TranslationKey = keyof (typeof translations)['en'];

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: TranslationKey) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>('en');

  useEffect(() => {
    const currentLang = languages.find(l => l.code === language) || languages[0];
    document.documentElement.lang = currentLang.code;
    document.documentElement.dir = currentLang.dir;
  }, [language]);

  const t = (key: TranslationKey): string => {
    const langTyped = language as keyof typeof translations;
    if (translations[langTyped] && translations[langTyped][key]) {
      return translations[langTyped][key];
    }
    return translations.en[key];
  };

  const dir = languages.find(l => l.code === language)?.dir || 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};