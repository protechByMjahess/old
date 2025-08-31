import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, FlatList, RefreshControl, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useLocalData } from '../../hooks/useLocalData';
import { SearchBar, CategoryCard, CategoryCardSkeleton, ProductCard, ProductCardSkeleton, SectionHeader } from '../../components';
import { Category, Product } from '../../hooks/useLocalData';

type HomeScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'SearchScreen' | 'AdDetailsScreen'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, isRTL } = useTranslation();
  const { categories, getRandomProducts, getFeaturedProducts, getProductsByCategory } = useLocalData();
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadedSections, setLoadedSections] = useState({
    categories: false,
    featured: false,
    categoryProducts: false
  });

  // Simulate realistic API call with proper timing and error handling
  const simulateApiCall = useCallback(async (operation: 'initial' | 'refresh' | 'section') => {
    try {
      // Simulate network latency with more realistic variance based on operation
      let minDelay, maxDelay;
      if (operation === 'refresh') {
        // Refresh operations are typically faster due to caching
        minDelay = 400;
        maxDelay = 1200;
      } else if (operation === 'section') {
        // Section loading is fastest
        minDelay = 300;
        maxDelay = 800;
      } else {
        // Initial load takes longer
        minDelay = 800;
        maxDelay = 2200;
      }
      const delay = Math.random() * (maxDelay - minDelay) + minDelay;
      
      // Simulate occasional network issues (2% chance for home screen - more stable)
      if (Math.random() < 0.02) {
        throw new Error('NETWORK_ERROR');
      }
      
      // Simulate CDN/cache behavior (faster response 20% of the time)
      const isCachedResponse = Math.random() < 0.2;
      const actualDelay = isCachedResponse ? delay * 0.3 : delay;
      
      // Simulate progress updates during API call
      const progressInterval = setInterval(() => {
        setLoadingProgress(prev => {
          const increment = Math.random() * 25 + 10; // 10-35% increments (faster than search)
          return Math.min(prev + increment, 95); // Cap at 95% until complete
        });
      }, 80);
      
      // Simulate server processing time
      await new Promise(resolve => setTimeout(resolve, actualDelay));
      
      // Complete the progress
      setLoadingProgress(100);
      clearInterval(progressInterval);
      
      // Simulate occasional server errors (1.5% chance - home is more stable)
      if (Math.random() < 0.015) {
        throw new Error('SERVER_ERROR');
      }
      
      // Simulate rate limiting (very rare for home screen - 0.5% chance)
      if (Math.random() < 0.005) {
        throw new Error('RATE_LIMIT_ERROR');
      }
      
      return { success: true, delay: actualDelay, cached: isCachedResponse };
    } catch (error) {
      setLoadingProgress(0);
      throw error;
    }
  }, []);

  const handleSearch = useCallback((query: string) => {
    try {
      setSearchQuery(query);
      navigation.navigate('SearchScreen', { 
        initialQuery: query,
        searchIn: 'all',
        hideFilters: true
      });
    } catch (error) {
      console.error('Search navigation error:', error);
    }
  }, [navigation]);

  const handleCategoryPress = useCallback((category: Category) => {
    try {
      navigation.navigate('SearchScreen', { 
        initialQuery: '',
        searchIn: 'category',
        categoryId: category.id
      });
    } catch (error) {
      console.error('Category navigation error:', error);
    }
  }, [navigation]);

  const handleProductPress = useCallback((product: Product) => {
    try {
      navigation.navigate('AdDetailsScreen', { adId: product.id });
    } catch (error) {
      console.error('Product navigation error:', error);
    }
  }, [navigation]);

  const handleSeeAllCategories = useCallback(() => {
    try {
      navigation.navigate('SearchScreen', { 
        initialQuery: '',
        searchIn: 'categories'
      });
    } catch (error) {
      console.error('See all categories error:', error);
    }
  }, [navigation]);

  const handleSeeAllProducts = useCallback(() => {
    try {
      navigation.navigate('SearchScreen', { 
        initialQuery: '',
        searchIn: 'products'
      });
    } catch (error) {
      console.error('See all products error:', error);
    }
  }, [navigation]);

  // Initial data loading simulation
  useEffect(() => {
    const performInitialLoad = async () => {
      try {
        setIsInitialLoading(true);
        setError(null);
        setLoadingProgress(0);
        
        // Simulate API call for initial load
        await simulateApiCall('initial');
        
        // Simulate realistic staggered loading with more natural timing
        const staggeredDelay = 300; // Base delay between sections
        setTimeout(() => {
          setLoadedSections(prev => ({ ...prev, categories: true }));
        }, staggeredDelay);
        
        setTimeout(() => {
          setLoadedSections(prev => ({ ...prev, featured: true }));
        }, staggeredDelay * 2.5);
        
        setTimeout(() => {
          setLoadedSections(prev => ({ ...prev, categoryProducts: true }));
        }, staggeredDelay * 4);
        
      } catch (error) {
        console.error('Initial load error:', error);
        setError(error instanceof Error ? error.message : 'Unknown error occurred');
        setRetryCount(prev => prev + 1);
      } finally {
        setIsInitialLoading(false);
      }
    };

    performInitialLoad();
  }, [simulateApiCall]);

  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      setError(null);
      setLoadingProgress(0);
      
      // Simulate API call for refresh
      await simulateApiCall('refresh');
      
      // Reset all sections as loaded
      setLoadedSections({
        categories: true,
        featured: true,
        categoryProducts: true
      });
      
    } catch (error) {
      console.error('Refresh error:', error);
      setError(error instanceof Error ? error.message : 'Refresh failed');
      setRetryCount(prev => prev + 1);
    } finally {
      setRefreshing(false);
    }
  }, [simulateApiCall]);

  const renderCategoryItem = useCallback(({ item }: { item: Category }) => (
    <CategoryCard 
      category={item} 
      onPress={handleCategoryPress}
      compact={true}
    />
  ), [handleCategoryPress]);

  const renderCategorySkeleton = useCallback(({ item }: { item: { id: string } }) => (
    <CategoryCardSkeleton key={item.id} compact={true} />
  ), []);

  const renderProductItem = useCallback(({ item }: { item: Product }) => (
    <ProductCard 
      product={item} 
      onPress={handleProductPress}
      compact={true}
    />
  ), [handleProductPress]);

  const renderProductSkeleton = useCallback(({ item }: { item: { id: string } }) => (
    <ProductCardSkeleton key={item.id} compact={true} />
  ), []);

  const renderHeader = useCallback(() => (
    <View style={styles.header}>
      <SearchBar 
        onSearch={handleSearch}
        placeholder={t('common.search')}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
  ), [handleSearch, searchQuery, t]);

  const renderCategoriesSection = useCallback(() => {
    const skeletonData = Array.from({ length: 5 }, (_, index) => ({ id: `skeleton-category-${index}` }));
    
    return (
      <View style={styles.section}>
        <SectionHeader 
          title={t('navigation.categories')}
          onSeeAll={handleSeeAllCategories}
          showSeeAll={loadedSections.categories}
        />
        {loadedSections.categories ? (
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        ) : (
          <FlatList
            data={skeletonData}
            renderItem={renderCategorySkeleton}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </View>
    );
  }, [categories, renderCategoryItem, renderCategorySkeleton, handleSeeAllCategories, t, loadedSections.categories]);

  const renderFeaturedProductsSection = useCallback(() => {
    const featuredProducts = getFeaturedProducts().slice(0, 5);
    const skeletonData = Array.from({ length: 5 }, (_, index) => ({ id: `skeleton-featured-${index}` }));
    
    return (
      <View style={styles.section}>
        <SectionHeader 
          title={t('products.featured')}
          onSeeAll={handleSeeAllProducts}
          showSeeAll={loadedSections.featured}
        />
        {loadedSections.featured ? (
          <FlatList
            data={featuredProducts}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        ) : (
          <FlatList
            data={skeletonData}
            renderItem={renderProductSkeleton}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </View>
    );
  }, [getFeaturedProducts, renderProductItem, renderProductSkeleton, handleSeeAllProducts, t, loadedSections.featured]);

  const renderCategoryProductsSection = useCallback((category: Category) => {
    const categoryProducts = getProductsByCategory(category.id).slice(0, 5);
    const skeletonData = Array.from({ length: 4 }, (_, index) => ({ id: `skeleton-${category.id}-${index}` }));
    
    if (!loadedSections.categoryProducts && categoryProducts.length === 0) return null;
    
    return (
      <View key={category.id} style={styles.section}>
        <SectionHeader 
          title={category.name}
          onSeeAll={() => handleCategoryPress(category)}
          showSeeAll={loadedSections.categoryProducts}
        />
        {loadedSections.categoryProducts ? (
          <FlatList
            data={categoryProducts}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        ) : (
          <FlatList
            data={skeletonData}
            renderItem={renderProductSkeleton}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )}
      </View>
    );
  }, [getProductsByCategory, renderProductItem, renderProductSkeleton, handleCategoryPress, loadedSections.categoryProducts]);

  const renderErrorState = useCallback(() => {
    if (!error) return null;

    const isNetworkError = error === 'NETWORK_ERROR';
    const isServerError = error === 'SERVER_ERROR';
    const isRateLimitError = error === 'RATE_LIMIT_ERROR';
    
    const getErrorIcon = () => {
      if (isNetworkError) return "wifi-outline";
      if (isRateLimitError) return "time-outline";
      return "server-outline";
    };
    
    const getErrorTitle = () => {
      if (isNetworkError) return 'Network Error';
      if (isRateLimitError) return 'Too Many Requests';
      return 'Server Error';
    };
    
    const getErrorSubtitle = () => {
      if (isNetworkError) return 'Please check your internet connection and try again.';
      if (isRateLimitError) return 'You\'ve made too many requests. Please wait a moment and try again.';
      return 'Something went wrong on our end. Please try again.';
    };
    
    return (
      <View style={styles.errorState}>
        <View style={[styles.errorStateIcon, { backgroundColor: colors.error }]}>
          <Ionicons 
            name={getErrorIcon()} 
            size={48} 
            color={colors.background} 
          />
        </View>
        <Text style={[styles.errorStateTitle, { color: colors.text }]}>
          {getErrorTitle()}
        </Text>
        <Text style={[styles.errorStateSubtitle, { color: colors.textSecondary }]}>
          {getErrorSubtitle()}
        </Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: colors.primary }]}
          onPress={() => {
            setError(null);
            setIsInitialLoading(true);
            setLoadedSections({
              categories: false,
              featured: false,
              categoryProducts: false
            });
          }}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={20} color={colors.background} />
          <Text style={[styles.retryButtonText, { color: colors.background }]}>
            {retryCount > 0 ? `Retry (${retryCount})` : 'Retry'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }, [error, retryCount, colors]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      {error ? (
        renderErrorState()
      ) : (
        <FlatList
          data={[]}
          renderItem={() => null}
          keyExtractor={() => 'header'}
          ListHeaderComponent={
            <View>
              {renderHeader()}
              {renderCategoriesSection()}
              {renderFeaturedProductsSection()}
              {categories.map(category => renderCategoryProductsSection(category))}
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 8,
  },
  section: {
    marginBottom: 24,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  productsList: {
    paddingHorizontal: 16,
  },
  separator: {
    width: 0,
  },
  errorState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    minHeight: 400,
  },
  errorStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  errorStateTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  errorStateSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;
