import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../store/hooks/useTheme';
import { useEffect, useRef } from 'react';

interface ProductCardSkeletonProps {
  compact?: boolean;
}

const ProductCardSkeleton: React.FC<ProductCardSkeletonProps> = ({ compact = false }) => {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const fadeInOut = () => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.7,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]).start(() => fadeInOut());
    };

    fadeInOut();
    return () => fadeAnim.stopAnimation();
  }, [fadeAnim]);

  const SkeletonBox = ({ width, height, style }: { width: number | string; height: number; style?: any }) => (
    <Animated.View
      style={[
        {
          width,
          height,
          backgroundColor: colors.border,
          borderRadius: 4,
          opacity: fadeAnim,
        },
        style,
      ]}
    />
  );

  if (compact) {
    return (
      <View style={[styles.compactContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <SkeletonBox width="100%" height={120} style={styles.compactImage} />
        <View style={styles.compactContent}>
          <SkeletonBox width="90%" height={16} style={{ marginBottom: 6 }} />
          <SkeletonBox width="70%" height={14} style={{ marginBottom: 8 }} />
          <View style={styles.compactMeta}>
            <SkeletonBox width="60%" height={12} />
            <SkeletonBox width="40%" height={20} style={{ borderRadius: 10 }} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <SkeletonBox width="100%" height={180} style={styles.image} />
      <View style={styles.content}>
        <SkeletonBox width="100%" height={18} style={{ marginBottom: 8 }} />
        <SkeletonBox width="80%" height={20} style={{ marginBottom: 12 }} />
        <View style={styles.meta}>
          <View style={styles.locationContainer}>
            <SkeletonBox width={16} height={16} style={{ marginRight: 4 }} />
            <SkeletonBox width="70%" height={14} />
          </View>
          <SkeletonBox width="30%" height={24} style={{ borderRadius: 12 }} />
        </View>
        <View style={styles.seller}>
          <SkeletonBox width="60%" height={14} />
          <SkeletonBox width={16} height={16} style={{ borderRadius: 8 }} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 280,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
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
    marginHorizontal: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
  },
  compactImage: {
    width: '100%',
    height: 120,
  },
  content: {
    padding: 16,
  },
  compactContent: {
    padding: 12,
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
  seller: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default ProductCardSkeleton;
