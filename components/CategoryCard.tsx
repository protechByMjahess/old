import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useTheme } from '../store/hooks/useTheme';
import { useTranslation } from '../store/hooks/useTranslation';
import { Category } from '../hooks/useLocalData';

interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
  compact?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onPress, compact = false }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const handlePress = () => {
    try {
      onPress(category);
    } catch (error) {
      console.error('Category press error:', error);
    }
  };

  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.compactContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Image source={{ uri: category.imageUrl }} style={styles.compactImage} />
        <Text style={[styles.compactTitle, { color: colors.text }]} numberOfLines={1}>
          {category.name}
        </Text>
        <Text style={[styles.compactCount, { color: colors.textSecondary }]}>
          {t('categories.productCount', { count: category.productCount })}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: category.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {category.name}
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
          {category.description}
        </Text>
        <Text style={[styles.count, { color: colors.primary }]}>
          {t('categories.productCount', { count: category.productCount })}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  compactContainer: {
    width: 120,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    padding: 12,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  compactImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'cover',
    marginBottom: 8,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 22,
  },
  compactTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 12,
  },
  count: {
    fontSize: 14,
    fontWeight: '600',
  },
  compactCount: {
    fontSize: 12,
    textAlign: 'center',
  },
});

export default CategoryCard;
