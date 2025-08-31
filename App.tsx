import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { useTheme } from './store/hooks/useTheme';
import { useTranslation } from './store/hooks/useTranslation';
import { LanguageSwitcher } from './components/LanguageSwitcher';

// Theme-aware component
const AppContent = () => {
  const { colors, mode, toggleTheme, isDarkMode } = useTheme();
  const { t, currentLanguage, isRTL } = useTranslation();

  const handleThemeToggle = () => {
    try {
      toggleTheme();
    } catch (error) {
      console.error('Failed to toggle theme:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>
            {t('common.appName')}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t('theme.currentTheme')}: {t(`theme.${mode}`)}
          </Text>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handleThemeToggle}
            activeOpacity={0.8}
          >
            <Text style={[styles.buttonText, { color: colors.background }]}>
              {t('theme.toggleTheme')}
            </Text>
          </TouchableOpacity>

          <View style={[styles.colorPreview, { backgroundColor: colors.surface }]}>
            <Text style={[styles.previewText, { color: colors.text }]}>
              {t('messages.welcome')}
            </Text>
          </View>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Language Info */}
          <View style={[styles.infoContainer, { backgroundColor: colors.surface }]}>
            <Text style={[styles.infoText, { color: colors.text }]}>
              {t('common.language')}: {currentLanguage.toUpperCase()}
            </Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {t('common.direction')}: {isRTL ? 'RTL' : 'LTR'}
            </Text>
          </View>
        </View>
      </ScrollView>
      
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
    </SafeAreaView>
  );
};

// Main App component with Redux Provider
export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    minHeight: 600,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 30,
  },
  button: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 30,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  colorPreview: {
    padding: 20,
    borderRadius: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  previewText: {
    fontSize: 14,
    textAlign: 'center',
  },
  infoContainer: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    minWidth: 200,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'center',
  },
});
