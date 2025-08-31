import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';

type HomeScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'SearchScreen' | 'AdDetailsScreen'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, currentLanguage, isRTL } = useTranslation();

  const handleNavigateToSearch = () => {
    try {
      navigation.navigate('SearchScreen');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  const handleNavigateToAdDetails = () => {
    try {
      navigation.navigate('AdDetailsScreen', { adId: 'sample-ad-123' });
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.content, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <Text style={[styles.helloText, { color: colors.text }]}>
          {t('screens.home.title')}
        </Text>
        
        <TouchableOpacity
          style={[styles.navigationButton, { backgroundColor: colors.primary }]}
          onPress={handleNavigateToSearch}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { color: colors.background }]}>
            {t('screens.home.searchButton')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navigationButton, { backgroundColor: colors.secondary }]}
          onPress={handleNavigateToAdDetails}
          activeOpacity={0.8}
        >
          <Text style={[styles.buttonText, { color: colors.background }]}>
            {t('screens.home.adDetailsButton')}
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

export default HomeScreen;
