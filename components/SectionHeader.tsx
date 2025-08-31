import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../store/hooks/useTheme';
import { useTranslation } from '../store/hooks/useTranslation';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  showSeeAll?: boolean;
  compact?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  onSeeAll, 
  showSeeAll = true, 
  compact = false 
}) => {
  const { colors } = useTheme();
  const { t, isRTL } = useTranslation();

  const handleSeeAll = () => {
    try {
      if (onSeeAll) {
        onSeeAll();
      }
    } catch (error) {
      console.error('See all error:', error);
    }
  };

  return (
    <View style={[
      styles.container, 
      { 
        flexDirection: isRTL ? 'row-reverse' : 'row',
        alignItems: 'center' 
      }
    ]}>
      <Text style={[
        styles.title, 
        { 
          color: colors.text,
          textAlign: isRTL ? 'right' : 'left'
        }, 
        compact && styles.compactTitle
      ]}>
        {title}
      </Text>
      {showSeeAll && onSeeAll && (
        <TouchableOpacity
          style={[
            styles.seeAllButton,
            { 
              flexDirection: isRTL ? 'row-reverse' : 'row',
              alignItems: 'center'
            }
          ]}
          onPress={handleSeeAll}
          activeOpacity={0.7}
        >
          <Text style={[
            styles.seeAllText, 
            { 
              color: colors.primary,
              marginRight: isRTL ? 0 : 4,
              marginLeft: isRTL ? 4 : 0
            }
          ]}>
            {t('categories.viewAll')}
          </Text>
          <Ionicons 
            name={isRTL ? "chevron-back" : "chevron-forward"} 
            size={16} 
            color={colors.primary} 
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    flex: 1,
  },
  compactTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  seeAllButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  seeAllText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SectionHeader;
