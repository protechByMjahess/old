import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { Ionicons } from '@expo/vector-icons';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'BottomTabNavigator'>;

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { t, currentLanguage, isRTL } = useTranslation();

  const handleNavigateToMain = () => {
    try {
      navigation.navigate('BottomTabNavigator');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const handleThemeToggle = () => {
    try {
      toggleTheme();
    } catch (error) {
      console.error('Theme toggle error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <Text style={[styles.helloText, { color: colors.text }]}>
          {t('screens.login.title')}
        </Text>
        
        <TouchableOpacity
          style={[styles.navigationButton, { backgroundColor: colors.primary }]}
          onPress={handleNavigateToMain}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { color: colors.background }]}>
            {t('screens.login.navigateButton')}
          </Text>
        </TouchableOpacity>

        {/* Theme Toggle Button */}
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: colors.secondary }]}
          onPress={handleThemeToggle}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isDarkMode ? "sunny" : "moon"} 
            size={20} 
            color={colors.background} 
            style={styles.themeIcon}
          />
          <Text style={[styles.buttonText, { color: colors.background }]}>
            {t('theme.toggleTheme')}
          </Text>
        </TouchableOpacity>

        {/* Language and Theme Info */}
        <View style={[styles.infoContainer, { backgroundColor: colors.surface }]}>
          <Text style={[styles.infoText, { color: colors.text }]}>
            {t('common.language')}: {currentLanguage.toUpperCase()}
          </Text>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {t('common.direction')}: {isRTL ? 'RTL' : 'LTR'}
          </Text>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            {t('theme.currentTheme')}: {t(`theme.${isDarkMode ? 'dark' : 'light'}`)}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  helloText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    alignSelf: 'center',
  },
  navigationButton: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 200,
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  themeButton: {
    flexDirection: 'row',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 30,
  },
  themeIcon: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoContainer: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    minWidth: 200,
    alignSelf: 'center',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'center',
  },
});

export default LoginScreen;
