import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, ScrollView, StatusBar } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SettingsTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useAuth } from '../../store/hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';
import SettingsCard from '../../components/SettingsCard';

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
        <SettingsCard
          type="language"
          title={t('settings.preferences.language.title')}
          subtitle={t('settings.preferences.language.subtitle')}
          icon="language"
          onLanguageChange={handleLanguageChange}
          currentLanguage={currentLanguage}
          isChangingLanguage={isChangingLanguage}
          showLanguageButtons={true}
        />

        {/* Theme Section */}
        <SettingsCard
          type="theme"
          title={t('settings.preferences.theme.title')}
          subtitle={t('settings.preferences.theme.subtitle')}
          icon={isDarkMode ? "moon" : "sunny"}
          onThemeChange={handleThemeChange}
          isDarkMode={isDarkMode}
          showThemeToggle={true}
        />

        {/* Security Section */}
        <SettingsCard
          type="security"
          title={t('settings.account.security.title')}
          subtitle="Account security and session management"
          icon="shield-checkmark"
          onLogout={handleLogout}
          showLogoutButton={true}
        />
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
    paddingTop: 20,
    paddingBottom: 40,
  },
});

export default SettingsScreen;
