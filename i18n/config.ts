import en from './translations/en.json';
import ar from './translations/ar.json';

export type SupportedLanguage = 'en' | 'ar';

export interface I18nConfig {
  defaultLanguage: SupportedLanguage;
  supportedLanguages: SupportedLanguage[];
  fallbackLanguage: SupportedLanguage;
  rtlLanguages: SupportedLanguage[];
}

export const i18nConfig: I18nConfig = {
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'ar'],
  fallbackLanguage: 'en',
  rtlLanguages: ['ar'],
};

export const translations = {
  en,
  ar,
} as const;

export const getTranslation = (language: SupportedLanguage) => {
  try {
    return translations[language] || translations[i18nConfig.fallbackLanguage];
  } catch (error) {
    console.error('Error loading translation:', error);
    return translations[i18nConfig.fallbackLanguage];
  }
};

export const isRTL = (language: SupportedLanguage): boolean => {
  return i18nConfig.rtlLanguages.includes(language);
};

export const getLanguageDirection = (language: SupportedLanguage): 'ltr' | 'rtl' => {
  return isRTL(language) ? 'rtl' : 'ltr';
};
