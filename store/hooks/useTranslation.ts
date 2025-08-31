import { useMemo } from 'react';
import { useAppSelector } from './useAppSelector';
import { selectCurrentLanguage } from '../slices/languageSlice';
import { getTranslation, SupportedLanguage, isRTL, getLanguageDirection } from '../../i18n/config';

export const useTranslation = () => {
  const currentLanguage = useAppSelector(selectCurrentLanguage);

  const translation = useMemo(() => {
    try {
      return getTranslation(currentLanguage);
    } catch (error) {
      console.error('Error getting translation:', error);
      // Fallback to English if there's an error
      return getTranslation('en');
    }
  }, [currentLanguage]);

  const t = useMemo(() => {
    return (key: string, params?: Record<string, string | number>): string => {
      try {
        const keys = key.split('.');
        let value: any = translation;

        // Navigate through nested keys
        for (const k of keys) {
          if (value && typeof value === 'object' && k in value) {
            value = value[k];
          } else {
            console.warn(`Translation key not found: ${key}`);
            return key; // Return the key if translation not found
          }
        }

        if (typeof value !== 'string') {
          console.warn(`Translation value is not a string for key: ${key}`);
          return key;
        }

        // Replace parameters if provided
        if (params) {
          return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
            return params[paramKey]?.toString() || match;
          });
        }

        return value;
      } catch (error) {
        console.error('Error in translation function:', error);
        return key;
      }
    };
  }, [translation]);

  const changeLanguage = (language: SupportedLanguage) => {
    try {
      // This would typically dispatch an action to change the language
      // For now, we'll just return the language
      return language;
    } catch (error) {
      console.error('Error changing language:', error);
      return currentLanguage;
    }
  };

  const isRTLMode = useMemo(() => isRTL(currentLanguage), [currentLanguage]);
  const direction = useMemo(() => getLanguageDirection(currentLanguage), [currentLanguage]);

  return {
    t,
    currentLanguage,
    changeLanguage,
    isRTL: isRTLMode,
    direction,
    translation,
  };
};
