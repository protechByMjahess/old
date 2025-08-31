import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../store/hooks/useTheme';
import { useTranslation } from '../store/hooks/useTranslation';
import { Product } from '../hooks/useLocalData';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
  compact?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, compact = false }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const handlePress = () => {
    try {
      onPress(product);
    } catch (error) {
      console.error('Product press error:', error);
    }
  };

  const formatPrice = (price: number, currency: string) => {
    try {
      return `${currency} ${price.toLocaleString()}`;
    } catch (error) {
      return `${currency} ${price}`;
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new':
        return colors.success;
      case 'used':
        return colors.warning;
      case 'refurbished':
        return colors.accent;
      default:
        return colors.textSecondary;
    }
  };

  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.compactContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <Image source={{ uri: product.mainImage }} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <Text style={[styles.compactTitle, { color: colors.text }]} numberOfLines={2}>
            {product.title}
          </Text>
          <Text style={[styles.compactPrice, { color: colors.primary }]}>
            {formatPrice(product.price, product.currency)}
          </Text>
          <View style={styles.compactMeta}>
            <Text style={[styles.compactLocation, { color: colors.textSecondary }]} numberOfLines={1}>
              {product.location.name}
            </Text>
            <View style={[styles.compactCondition, { backgroundColor: getConditionColor(product.condition) }]}>
              <Text style={[styles.compactConditionText, { color: colors.background }]}>
                {t(`products.${product.condition}`)}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: product.mainImage }} style={styles.image} />
      {product.isFeatured && (
        <View style={[styles.featuredBadge, { backgroundColor: colors.accent }]}>
          <Text style={[styles.featuredText, { color: colors.background }]}>
            {t('products.featured')}
          </Text>
        </View>
      )}
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={[styles.price, { color: colors.primary }]}>
          {formatPrice(product.price, product.currency)}
        </Text>
        <View style={styles.meta}>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color={colors.textSecondary} />
            <Text style={[styles.location, { color: colors.textSecondary }]} numberOfLines={1}>
              {product.location.name}
            </Text>
          </View>
          <View style={[styles.condition, { backgroundColor: getConditionColor(product.condition) }]}>
            <Text style={[styles.conditionText, { color: colors.background }]}>
              {t(`products.${product.condition}`)}
            </Text>
          </View>
        </View>
        <View style={styles.seller}>
          <Text style={[styles.sellerName, { color: colors.textSecondary }]} numberOfLines={1}>
            {product.seller.name}
          </Text>
          {product.seller.verified && (
            <Ionicons name="checkmark-circle" size={16} color={colors.success} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 280,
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
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  compactImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  featuredBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  featuredText: {
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  compactContent: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 20,
  },
  compactTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  compactPrice: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  compactMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  location: {
    fontSize: 14,
    marginLeft: 4,
    flex: 1,
  },
  compactLocation: {
    fontSize: 12,
    marginLeft: 4,
    flex: 1,
  },
  condition: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  compactCondition: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  conditionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  compactConditionText: {
    fontSize: 10,
    fontWeight: '600',
  },
  seller: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sellerName: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
});

export default ProductCard;
