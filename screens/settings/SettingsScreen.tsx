import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ScrollView, StatusBar } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SettingsTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useAuth } from '../../store/hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';

type SettingsScreenNavigationProp = StackNavigationProp<SettingsTabParamList, 'SettingsScreen'>;

const SettingsScreen = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { colors, isDarkMode, toggleTheme, setTheme } = useTheme();
  const { t, currentLanguage, isRTL, changeLanguage } = useTranslation();
  const { logout } = useAuth();
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);

  const handleGoBack = () => {
    try {
      navigation.goBack();
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const handleLogout = async () => {
    try {
      Alert.alert(
        t('common.logout'),
        t('common.logoutConfirm'),
        [
          {
            text: t('common.cancel'),
            style: 'cancel',
          },
          {
            text: t('common.logout'),
            style: 'destructive',
            onPress: async () => {
              try {
                await logout();
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'AuthStack' as any }],
                  })
                );
              } catch (error) {
                console.error('Logout error:', error);
                Alert.alert(
                  t('common.error'),
                  t('errors.unknownError'),
                  [{ text: t('common.done'), style: 'default' }]
                );
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleLanguageChange = async (language: 'en' | 'ar') => {
    try {
      setIsChangingLanguage(true);
      changeLanguage(language);
      
      // Add a small delay to show the change
      setTimeout(() => {
        setIsChangingLanguage(false);
      }, 500);
    } catch (error) {
      console.error('Language change error:', error);
      setIsChangingLanguage(false);
    }
  };

  const handleThemeChange = () => {
    try {
      toggleTheme();
    } catch (error) {
      console.error('Theme change error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      {/* Elegant Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.surface }]}
          onPress={handleGoBack}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t('settings.title')}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Language Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { backgroundColor: colors.surface }]}>
            <View style={[styles.iconContainer, { backgroundColor: colors.primary }]}>
              <Ionicons name="language" size={24} color={colors.background} />
            </View>
            <View style={styles.sectionHeaderContent}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {t('settings.preferences.language.title')}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                {t('settings.preferences.language.subtitle')}
              </Text>
            </View>
          </View>
          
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
                Changing language...
              </Text>
            </View>
          )}
        </View>

        {/* Theme Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { backgroundColor: colors.surface }]}>
            <View style={[styles.iconContainer, { backgroundColor: isDarkMode ? colors.primary : colors.secondary }]}>
              <Ionicons name={isDarkMode ? "moon" : "sunny"} size={24} color={colors.background} />
            </View>
            <View style={styles.sectionHeaderContent}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {t('settings.preferences.theme.title')}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                {t('settings.preferences.theme.subtitle')}
              </Text>
            </View>
          </View>
          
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
                  {isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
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
        </View>

        {/* Logout Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { backgroundColor: colors.surface }]}>
            <View style={[styles.iconContainer, { backgroundColor: colors.error }]}>
              <Ionicons name="shield-checkmark" size={24} color={colors.background} />
            </View>
            <View style={styles.sectionHeaderContent}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {t('settings.account.security.title')}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                Account security and session management
              </Text>
            </View>
          </View>
          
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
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

export default SettingsScreen;
