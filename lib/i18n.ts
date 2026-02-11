import React, { useState, useCallback, createContext, useContext } from 'react';

export type Language = 'my' | 'en';

const translations = {
  my: {
    'nav.home': 'ပင်မစာမျက်နှာ',
    'nav.about': 'May အကြောင်း',
    'nav.history': 'မှတ်တမ်းများ',
    'hero.tagline': 'May ရဲ့ AI ဟင်းချက်နည်းများ',
    'form.placeholder': 'ဥပမာ - ကြက်သား၊ ငရုတ်သီး...',
    'chef.wisdom': 'May ရဲ့ အကြံပြုချက်',
    'common.cook': 'ချက်ပြုတ်မယ်',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About May',
    'nav.history': 'History',
    'hero.tagline': "May's AI-Powered Recipes",
    'form.placeholder': 'e.g., chicken, chili...',
    'chef.wisdom': "May's Wisdom",
    'common.cook': "Let's Cook",
  },
};

const I18nContext = createContext<
  | {
      lang: Language;
      setLang: (l: Language) => void;
      t: (key: string) => string;
    }
  | undefined
>(undefined);

// Using React.createElement instead of JSX because this is a .ts file (not .tsx)
export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('my');

  const t = useCallback(
    (key: string) => {
      const keys = key.split('.');
      let current: any = translations[lang];
      for (const k of keys) {
        current = current?.[k];
      }
      return current || key;
    },
    [lang],
  );

  return React.createElement(I18nContext.Provider, { value: { lang, setLang, t } }, children);
};

export const useTranslation = () => {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useTranslation must be used within I18nProvider');
  return context;
};
