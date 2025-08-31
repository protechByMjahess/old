import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../store/hooks/useTheme';
import { useEffect, useRef } from 'react';

interface CategoryCardSkeletonProps {
  compact?: boolean;
}

const CategoryCardSkeleton: React.FC<CategoryCardSkeletonProps> = ({ compact = false }) => {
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
        <SkeletonBox width="100%" height={60} style={styles.compactIcon} />
        <View style={styles.compactContent}>
          <SkeletonBox width="80%" height={14} style={{ marginBottom: 4 }} />
          <SkeletonBox width="60%" height={12} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <SkeletonBox width="100%" height={80} style={styles.icon} />
      <View style={styles.content}>
        <SkeletonBox width="90%" height={16} style={{ marginBottom: 6 }} />
        <SkeletonBox width="70%" height={14} style={{ marginBottom: 8 }} />
        <SkeletonBox width="50%" height={12} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 150,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginHorizontal: 8,
  },
  compactContainer: {
    width: 120,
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
  icon: {
    width: '100%',
    height: 80,
    margin: 16,
    alignSelf: 'center',
    borderRadius: 8,
  },
  compactIcon: {
    width: '70%',
    height: 60,
    margin: 16,
    alignSelf: 'center',
    borderRadius: 8,
  },
  content: {
    padding: 16,
    paddingTop: 0,
  },
  compactContent: {
    padding: 12,
    paddingTop: 0,
  },
});

export default CategoryCardSkeleton;
