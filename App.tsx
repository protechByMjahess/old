import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { useTheme } from './store/hooks/useTheme';

// Theme-aware component
const AppContent = () => {
  const { colors, mode, toggleTheme, isDarkMode } = useTheme();

  const handleThemeToggle = () => {
    try {
      toggleTheme();
    } catch (error) {
      console.error('Failed to toggle theme:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          OLX App
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Current Theme: {mode}
        </Text>
        
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleThemeToggle}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { color: colors.background }]}>
            Toggle Theme
          </Text>
        </TouchableOpacity>

        <View style={[styles.colorPreview, { backgroundColor: colors.surface }]}>
          <Text style={[styles.previewText, { color: colors.text }]}>
            Surface Color Preview
          </Text>
        </View>
      </View>
      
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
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
});
