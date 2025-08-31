import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppDispatch } from '../store/hooks/useAppDispatch';
import { useTranslation } from '../store/hooks/useTranslation';
import { setLanguage } from '../store/slices/languageSlice';
import { SupportedLanguage } from '../i18n/config';
import { useTheme } from '../store/hooks/useTheme';

export const LanguageSwitcher: React.FC = () => {
  const dispatch = useAppDispatch();
  const { t, currentLanguage, isRTL } = useTranslation();
  const { colors } = useTheme();

  const handleLanguageChange = (language: SupportedLanguage) => {
    try {
      dispatch(setLanguage(language));
    } catch (error) {
      console.error('Failed to change language:', error);
    }
  };

  const languages: { code: SupportedLanguage; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {t('theme.themeMode')}
      </Text>
      
      <View style={styles.languageContainer}>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.languageButton,
              {
                backgroundColor: currentLanguage === lang.code ? colors.primary : colors.background,
                borderColor: colors.border,
              },
            ]}
            onPress={() => handleLanguageChange(lang.code)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.languageText,
                {
                  color: currentLanguage === lang.code ? colors.background : colors.text,
                },
              ]}
            >
              {lang.nativeName}
            </Text>
            <Text
              style={[
                styles.languageSubtext,
                {
                  color: currentLanguage === lang.code ? colors.background : colors.textSecondary,
                },
              ]}
            >
              {lang.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.infoContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          {t('common.currentTheme')}: {t(`theme.${currentLanguage === 'en' ? 'light' : 'dark'}`)}
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          {t('common.direction')}: {isRTL ? 'RTL' : 'LTR'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  languageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  languageButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 1,
    minWidth: 100,
    alignItems: 'center',
  },
  languageText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  languageSubtext: {
    fontSize: 12,
  },
  infoContainer: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
  },
});
