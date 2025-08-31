import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../store/hooks/useTheme';
import { useTranslation } from '../store/hooks/useTranslation';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder, 
  value = '', 
  onChangeText 
}) => {
  const { colors, isDarkMode } = useTheme();
  const { t, isRTL } = useTranslation();
  const [searchQuery, setSearchQuery] = useState(value);

  const handleSearch = () => {
    try {
      if (searchQuery.trim()) {
        onSearch(searchQuery.trim());
      }
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleTextChange = (text: string) => {
    setSearchQuery(text);
    if (onChangeText) {
      onChangeText(text);
    }
  };

  return (
    <View style={[
      styles.container, 
      { 
        flexDirection: isRTL ? 'row-reverse' : 'row',
        alignItems: 'center',
        gap: 12
      }
    ]}>
      <View style={[
        styles.searchContainer, 
        { 
          backgroundColor: colors.background, 
          borderColor: colors.border,
          flexDirection: isRTL ? 'row-reverse' : 'row'
        }
      ]}>
        <Ionicons 
          name="search" 
          size={20} 
          color={colors.textSecondary} 
          style={[
            styles.searchIcon, 
            { 
              marginLeft: isRTL ? 0 : 12, 
              marginRight: isRTL ? 12 : 0 
            }
          ]} 
        />
        <TextInput
          style={[
            styles.input, 
            { 
              color: colors.text, 
              textAlign: isRTL ? 'right' : 'left',
              paddingLeft: isRTL ? 8 : 8,
              paddingRight: isRTL ? 8 : 8
            }
          ]}
          placeholder={placeholder || t('common.search')}
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={handleTextChange}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            style={[
              styles.clearButton,
              { 
                marginLeft: isRTL ? 8 : 0,
                marginRight: isRTL ? 0 : 8
              }
            ]}
            onPress={() => handleTextChange('')}
            activeOpacity={0.7}
          >
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={[
          styles.searchButton, 
          { 
            backgroundColor: colors.primary,
            alignItems: 'center'
          }
        ]}
        onPress={handleSearch}
        activeOpacity={0.8}
      >
        <Text style={[
          styles.searchButtonText, 
          { 
            color: colors.background,
            textAlign: 'center'
          }
        ]}>
          {t('common.search')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchContainer: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
  },
  clearButton: {
    padding: 4,
  },
  searchButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 80,
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SearchBar;
