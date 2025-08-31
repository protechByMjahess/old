import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { Ionicons } from '@expo/vector-icons';

type SearchScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'SearchScreen'>;

const SearchScreen = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, currentLanguage, isRTL } = useTranslation();

  const handleClose = () => {
    try {
      navigation.goBack();
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      {/* Modal Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {t('navigation.search')}
          </Text>
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: colors.surface }]}
            onPress={handleClose}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Content */}
      <View style={[styles.content, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <View style={[styles.searchIconContainer, { backgroundColor: colors.primary }]}>
          <Ionicons name="search" size={48} color={colors.background} />
        </View>
        
        <Text style={[styles.title, { color: colors.text }]}>
          {t('screens.search.title')}
        </Text>
        
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Search functionality will be implemented here
        </Text>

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
  header: {
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  searchIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    alignSelf: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    alignSelf: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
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

export default SearchScreen;
