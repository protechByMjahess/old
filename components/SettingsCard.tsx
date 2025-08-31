import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../store/hooks/useTheme';
import { useTranslation } from '../store/hooks/useTranslation';

export interface SettingsCardProps {
  type: 'language' | 'theme' | 'security';
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onPress?: () => void;
  onLanguageChange?: (language: 'en' | 'ar') => void;
  onThemeChange?: () => void;
  onLogout?: () => void;
  currentLanguage?: 'en' | 'ar';
  isDarkMode?: boolean;
  isChangingLanguage?: boolean;
  showLanguageButtons?: boolean;
  showThemeToggle?: boolean;
  showLogoutButton?: boolean;
}

const SettingsCard: React.FC<SettingsCardProps> = ({
  type,
  title,
  subtitle,
  icon,
  iconColor,
  onPress,
  onLanguageChange,
  onThemeChange,
  onLogout,
  currentLanguage = 'en',
  isDarkMode = false,
  isChangingLanguage = false,
  showLanguageButtons = false,
  showThemeToggle = false,
  showLogoutButton = false,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const getIconColor = () => {
    if (iconColor) return iconColor;
    
    switch (type) {
      case 'language':
        return colors.primary;
      case 'theme':
        return isDarkMode ? colors.primary : colors.secondary;
      case 'security':
        return colors.error;
      default:
        return colors.primary;
    }
  };

  const handleLanguageChange = async (language: 'en' | 'ar') => {
    try {
      if (onLanguageChange) {
        await onLanguageChange(language);
      }
    } catch (error) {
      console.error('Language change error:', error);
      Alert.alert(
        t('common.error'),
        t('errors.languageChangeFailed'),
        [{ text: t('common.done'), style: 'default' }]
      );
    }
  };

  const handleThemeChange = () => {
    try {
      if (onThemeChange) {
        onThemeChange();
      }
    } catch (error) {
      console.error('Theme change error:', error);
      Alert.alert(
        t('common.error'),
        t('errors.themeChangeFailed'),
        [{ text: t('common.done'), style: 'default' }]
      );
    }
  };

  const handleLogout = () => {
    try {
      if (onLogout) {
        onLogout();
      }
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert(
        t('common.error'),
        t('errors.logoutFailed'),
        [{ text: t('common.done'), style: 'default' }]
      );
    }
  };

  const renderLanguageButtons = () => {
    if (!showLanguageButtons) return null;

    return (
      <>
        <View style={styles.languageButtonsContainer}>
          <TouchableOpacity
            style={[
              styles.languageButton,
              { 
                backgroundColor: currentLanguage === 'en' ? colors.primary : colors.surface,
                borderColor: currentLanguage === 'en' ? colors.primary : colors.border,
                shadowColor: currentLanguage === 'en' ? colors.primary : 'transparent'
              }
            ]}
            onPress={() => handleLanguageChange('en')}
            activeOpacity={0.8}
            disabled={isChangingLanguage}
          >
            <View style={[
              styles.languageButtonContent,
              { backgroundColor: currentLanguage === 'en' ? colors.background : colors.surface }
            ]}>
              <Text style={[
                styles.languageButtonText,
                { color: currentLanguage === 'en' ? colors.primary : colors.text }
              ]}>
                {t('settings.preferences.language.english')}
              </Text>
              {currentLanguage === 'en' && (
                <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.languageButton,
              { 
                backgroundColor: currentLanguage === 'ar' ? colors.primary : colors.surface,
                borderColor: currentLanguage === 'ar' ? colors.primary : colors.border,
                shadowColor: currentLanguage === 'ar' ? colors.primary : 'transparent'
              }
            ]}
            onPress={() => handleLanguageChange('ar')}
            activeOpacity={0.8}
            disabled={isChangingLanguage}
          >
            <View style={[
              styles.languageButtonContent,
              { backgroundColor: currentLanguage === 'ar' ? colors.background : colors.surface }
            ]}>
              <Text style={[
                styles.languageButtonText,
                { color: currentLanguage === 'ar' ? colors.primary : colors.text }
              ]}>
                {t('settings.preferences.language.arabic')}
              </Text>
              {currentLanguage === 'ar' && (
                <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              )}
            </View>
          </TouchableOpacity>
        </View>
        
        {isChangingLanguage && (
          <View style={[styles.languageChangeIndicator, { backgroundColor: colors.surface }]}>
            <Ionicons name="sync" size={16} color={colors.primary} />
            <Text style={[styles.languageChangeText, { color: colors.primary }]}>
              {t('settings.preferences.language.changing')}
            </Text>
          </View>
        )}
      </>
    );
  };

  const renderThemeToggle = () => {
    if (!showThemeToggle) return null;

    return (
      <TouchableOpacity
        style={[styles.themeToggle, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={handleThemeChange}
        activeOpacity={0.8}
      >
        <View style={styles.themeToggleContent}>
          <View style={styles.themeInfo}>
            <Text style={[styles.themeToggleText, { color: colors.text }]}>
              {t(`theme.${isDarkMode ? 'dark' : 'light'}`)}
            </Text>
            <Text style={[styles.themeToggleSubtext, { color: colors.textSecondary }]}>
              {isDarkMode ? t('settings.preferences.theme.switchToLight') : t('settings.preferences.theme.switchToDark')}
            </Text>
          </View>
          <View style={[
            styles.themeToggleButton,
            { 
              backgroundColor: isDarkMode ? colors.primary : colors.secondary,
              shadowColor: isDarkMode ? colors.primary : colors.secondary
            }
          ]}>
            <Ionicons 
              name={isDarkMode ? "moon" : "sunny"} 
              size={20} 
              color={colors.background} 
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderLogoutButton = () => {
    if (!showLogoutButton) return null;

    return (
      <TouchableOpacity
        style={[styles.logoutButton, { backgroundColor: colors.error }]}
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <View style={styles.logoutButtonContent}>
          <Ionicons name="log-out-outline" size={24} color={colors.background} />
          <Text style={[styles.logoutButtonText, { color: colors.background }]}>
            {t('settings.logout.button')}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.background} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.section}>
      <View style={[styles.sectionHeader, { backgroundColor: colors.surface }]}>
        <View style={[styles.iconContainer, { backgroundColor: getIconColor() }]}>
          <Ionicons name={icon} size={24} color={colors.background} />
        </View>
        <View style={styles.sectionHeaderContent}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {title}
          </Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        </View>
      </View>
      
      {renderLanguageButtons()}
      {renderThemeToggle()}
      {renderLogoutButton()}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  sectionHeaderContent: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  languageButtonsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  languageButton: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  languageButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  languageButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  languageChangeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  languageChangeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  themeToggle: {
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  themeToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  themeInfo: {
    flex: 1,
  },
  themeToggleText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  themeToggleSubtext: {
    fontSize: 14,
    lineHeight: 20,
  },
  themeToggleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
});

export default SettingsCard;
