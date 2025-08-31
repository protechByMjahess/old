import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { Ionicons } from '@expo/vector-icons';

type AdDetailsScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'AdDetailsScreen'>;
type AdDetailsScreenRouteProp = RouteProp<HomeStackTabParamList, 'AdDetailsScreen'>;

const AdDetailsScreen = () => {
  const navigation = useNavigation<AdDetailsScreenNavigationProp>();
  const route = useRoute<AdDetailsScreenRouteProp>();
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
            {t('screens.adDetails.title')}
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

      {/* Ad Details Content */}
      <View style={[styles.content, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
        <View style={[styles.adIconContainer, { backgroundColor: colors.primary }]}>
          <Ionicons name="document-text" size={48} color={colors.background} />
        </View>
        
        <Text style={[styles.title, { color: colors.text }]}>
          {t('screens.adDetails.title')}
        </Text>
        
        <View style={[styles.adIdContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.adIdLabel, { color: colors.textSecondary }]}>
            {t('screens.adDetails.adIdLabel')}:
          </Text>
          <Text style={[styles.adIdValue, { color: colors.text }]}>
            {route.params.adId}
          </Text>
        </View>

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
  adIconContainer: {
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
    marginBottom: 24,
    textAlign: 'center',
    alignSelf: 'center',
  },
  adIdContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 40,
    minWidth: 200,
    alignSelf: 'center',
    alignItems: 'center',
  },
  adIdLabel: {
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'center',
  },
  adIdValue: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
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

export default AdDetailsScreen;
