import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, FlatList, TouchableOpacity, TextInput, ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useLocalData } from '../../hooks/useLocalData';
import { ProductCard, CategoryCard, ProductCardSkeleton } from '../../components';
import { Product, Category, SearchFilters } from '../../hooks/useLocalData';

type SearchScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'SearchScreen'>;
type SearchScreenRouteProp = RouteProp<HomeStackTabParamList, 'SearchScreen'>;

const SearchScreen = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const route = useRoute<SearchScreenRouteProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, isRTL } = useTranslation();
  const { 
    categories, 
    locations, 
    searchProducts, 
    getProductsByCategory 
  } = useLocalData();

  const [searchQuery, setSearchQuery] = useState(route.params?.initialQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(route.params?.categoryId);
  const [selectedLocation, setSelectedLocation] = useState<string | undefined>();
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [selectedCondition, setSelectedCondition] = useState<string | undefined>();
  const [sortBy, setSortBy] = useState<string>('relevance');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filtersChanged, setFiltersChanged] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const conditions = ['new', 'used', 'refurbished'];
  const sortOptions = [
    { key: 'relevance', label: t('common.search'), icon: 'search' },
    { key: 'price_low', label: t('screens.search.priceLowToHigh'), icon: 'trending-up' },
    { key: 'price_high', label: t('screens.search.priceHighToLow'), icon: 'trending-down' },
    { key: 'date_newest', label: t('screens.search.newestFirst'), icon: 'time' },
    { key: 'date_oldest', label: t('screens.search.oldestFirst'), icon: 'time-outline' }
  ];

  // Generate skeleton data for loading state with realistic count
  const getSkeletonData = useCallback((count: number = 6) => {
    return Array.from({ length: count }, (_, index) => ({ id: `skeleton-${index}` }));
  }, []);
  
  const skeletonData = getSkeletonData(8); // Show 8 skeletons for initial load

  // Simulate realistic API call with proper timing and error handling
  const simulateApiCall = useCallback(async (operation: 'initial' | 'search' | 'category') => {
    try {
      // Simulate network latency - shorter for search from navigation
      let minDelay, maxDelay;
      if (operation === 'search' && route.params?.initialQuery) {
        // Faster for search from home screen
        minDelay = 600;
        maxDelay = 1200;
      } else {
        // Normal timing for other operations
        minDelay = 800;
        maxDelay = 2500;
      }
      const delay = Math.random() * (maxDelay - minDelay) + minDelay;
      
      // Simulate occasional network issues (5% chance)
      if (Math.random() < 0.05) {
        throw new Error('NETWORK_ERROR');
      }
      
      // Simulate progress updates during API call
      const progressInterval = setInterval(() => {
        setLoadingProgress(prev => {
          const increment = Math.random() * 15 + 5; // 5-20% increments
          return Math.min(prev + increment, 90); // Cap at 90% until complete
        });
      }, 100);
      
      // Simulate server processing time
      await new Promise(resolve => setTimeout(resolve, delay));
      
      // Complete the progress
      setLoadingProgress(100);
      clearInterval(progressInterval);
      
      // Simulate occasional server errors (3% chance)
      if (Math.random() < 0.03) {
        throw new Error('SERVER_ERROR');
      }
      
      // Simulate rate limiting (1% chance)
      if (Math.random() < 0.01) {
        throw new Error('RATE_LIMIT_ERROR');
      }
      
      return { success: true, delay };
    } catch (error) {
      setLoadingProgress(0);
      throw error;
    }
  }, [route.params]);

  // Initial search when component mounts or route params change
  useEffect(() => {
    const performInitialLoad = async () => {
      try {
        // Check if we're coming with search params - if so, skip initial loading and go directly to search
        const hasSearchParams = route.params?.searchIn === 'products' || route.params?.initialQuery;
        
        if (hasSearchParams) {
          // Skip initial loading animation and go directly to search
          setIsInitialLoading(false);
          setHasSearched(false);
          return;
        }
        
        setIsInitialLoading(true);
        setError(null);
        setLoadingProgress(0);
        
        // Simulate API call for initial load (only when no search params)
        await simulateApiCall('initial');
        
        if (route.params?.searchIn === 'category' && route.params?.categoryId) {
          const categoryProducts = getProductsByCategory(route.params.categoryId);
          setSearchResults(categoryProducts);
          setHasSearched(true);
        } else if (route.params?.searchIn === 'categories') {
          setSearchResults([]);
          setHasSearched(false);
        } else {
          setHasSearched(false);
        }
      } catch (error) {
        console.error('Initial load error:', error);
        setError(error instanceof Error ? error.message : 'Unknown error occurred');
        setRetryCount(prev => prev + 1);
      } finally {
        setIsInitialLoading(false);
      }
    };

    performInitialLoad();
  }, [route.params, getProductsByCategory, simulateApiCall]);

  const performSearch = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasSearched(true);
      setFiltersChanged(false);
      setError(null);
      setLoadingProgress(0);

      // Simulate API call for search
      await simulateApiCall('search');

      const filters: SearchFilters = {
        query: searchQuery || undefined,
        categoryId: selectedCategory,
        locationId: selectedLocation,
        minPrice: minPrice ? parseFloat(minPrice) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        condition: selectedCondition as any,
        sortBy: sortBy as any
      };

      const results = await searchProducts(filters);
      setSearchResults(results.products);
    } catch (error) {
      console.error('Search error:', error);
      setError(error instanceof Error ? error.message : 'Search failed');
      setSearchResults([]);
      setRetryCount(prev => prev + 1);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, selectedCategory, selectedLocation, minPrice, maxPrice, selectedCondition, sortBy, searchProducts, simulateApiCall]);

  // Handle search operations
  useEffect(() => {
    // If we have search params, trigger search immediately
    if (route.params && (route.params.searchIn === 'products' || route.params.initialQuery)) {
      performSearch();
    }
  }, [route.params, performSearch]);

  // Track filter changes
  useEffect(() => {
    if (hasSearched) {
      setFiltersChanged(true);
    }
  }, [selectedCategory, selectedLocation, selectedCondition, sortBy, minPrice, maxPrice]);

  const handleApplyFilters = useCallback(() => {
    performSearch();
    setShowFilters(false);
  }, [performSearch]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory(undefined);
    setSelectedLocation(undefined);
    setMinPrice('');
    setMaxPrice('');
    setSelectedCondition(undefined);
    setSortBy('relevance');
    setSearchResults([]);
    setHasSearched(false);
    setFiltersChanged(false);
    setIsLoading(false);
  }, []);

  const handleProductPress = useCallback((product: Product) => {
    try {
      navigation.navigate('AdDetailsScreen', { adId: product.id });
    } catch (error) {
      console.error('Product navigation error:', error);
    }
  }, [navigation]);

  const handleCategoryPress = useCallback((category: Category) => {
    try {
      setSelectedCategory(category.id);
      setSearchQuery('');
      // Don't call performSearch here as it will be triggered by useEffect
    } catch (error) {
      console.error('Category selection error:', error);
    }
  }, []);

  const handleFilterChange = useCallback((filterType: string, value: any) => {
    try {
      switch (filterType) {
        case 'category':
          setSelectedCategory(value);
          break;
        case 'location':
          setSelectedLocation(value);
          break;
        case 'condition':
          setSelectedCondition(value);
          break;
        case 'sortBy':
          setSortBy(value);
          break;
        case 'minPrice':
          setMinPrice(value);
          break;
        case 'maxPrice':
          setMaxPrice(value);
          break;
      }
    } catch (error) {
      console.error('Filter change error:', error);
    }
  }, []);

  const renderFiltersHeader = useCallback(() => (
    <View style={[styles.filtersHeaderContainer, { backgroundColor: colors.background }]}>
      <View style={styles.filtersHeaderContent}>
        <TouchableOpacity
          style={[styles.filterToggleButton, { backgroundColor: showFilters ? colors.primary : colors.surface, borderColor: colors.border }]}
          onPress={() => setShowFilters(!showFilters)}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={showFilters ? "options" : "options-outline"} 
            size={20} 
            color={showFilters ? colors.background : colors.primary} 
          />
          <Text style={[styles.filterToggleText, { color: showFilters ? colors.background : colors.primary }]}>
            {t('common.filter')}
          </Text>
        </TouchableOpacity>
        
        {filtersChanged && (
          <TouchableOpacity
            style={[styles.applyFiltersButton, { backgroundColor: colors.primary }]}
            onPress={handleApplyFilters}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark" size={20} color={colors.background} />
            <Text style={[styles.applyFiltersText, { color: colors.background }]}>
              {t('screens.search.applyFilters')}
            </Text>
          </TouchableOpacity>
        )}
        
        {hasSearched && (
          <TouchableOpacity
            style={[styles.clearFiltersButton, { backgroundColor: colors.error }]}
            onPress={handleClearFilters}
            activeOpacity={0.8}
          >
            <Ionicons name="refresh" size={16} color={colors.background} />
            <Text style={[styles.clearFiltersText, { color: colors.background }]}>
              {t('screens.search.clearFilters')}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  ), [showFilters, hasSearched, filtersChanged, colors, t, handleApplyFilters, handleClearFilters]);

  const renderFilters = useCallback(() => {
    if (!showFilters) return null;

    return (
      <View style={[styles.filtersContainer, { backgroundColor: colors.surface }]}>
        <View style={styles.filtersHeader}>
          <Text style={[styles.filtersTitle, { color: colors.text }]}>
            {t('screens.search.filters')}
          </Text>
          <TouchableOpacity onPress={() => setShowFilters(false)} activeOpacity={0.7}>
            <Ionicons name="chevron-up" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.filtersScroll}>
          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: colors.text }]}>
              {t('navigation.categories')}
            </Text>
            <View style={styles.filterChips}>
              <TouchableOpacity
                style={[styles.filterChip, { backgroundColor: selectedCategory ? colors.background : colors.primary, borderColor: colors.border }]}
                onPress={() => handleFilterChange('category', undefined)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterChipText, { color: selectedCategory ? colors.textSecondary : colors.background }]}>
                  {t('screens.search.allCategories')}
                </Text>
              </TouchableOpacity>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.filterChip, 
                    { 
                      backgroundColor: selectedCategory === category.id ? colors.primary : colors.background,
                      borderColor: colors.border 
                    }
                  ]}
                  onPress={() => handleFilterChange('category', category.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.filterChipText, 
                    { color: selectedCategory === category.id ? colors.background : colors.textSecondary }
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: colors.text }]}>
              {t('products.location')}
            </Text>
            <View style={styles.filterChips}>
              <TouchableOpacity
                style={[styles.filterChip, { backgroundColor: selectedLocation ? colors.background : colors.primary, borderColor: colors.border }]}
                onPress={() => handleFilterChange('location', undefined)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterChipText, { color: selectedLocation ? colors.textSecondary : colors.background }]}>
                  {t('screens.search.allLocations')}
                </Text>
              </TouchableOpacity>
              {locations.map((location) => (
                <TouchableOpacity
                  key={location.id}
                  style={[
                    styles.filterChip, 
                    { 
                      backgroundColor: selectedLocation === location.id ? colors.primary : colors.background,
                      borderColor: colors.border 
                    }
                  ]}
                  onPress={() => handleFilterChange('location', location.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.filterChipText, 
                    { color: selectedLocation === location.id ? colors.background : colors.textSecondary }
                  ]}>
                    {location.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: colors.text }]}>
              {t('products.condition')}
            </Text>
            <View style={styles.filterChips}>
              <TouchableOpacity
                style={[styles.filterChip, { backgroundColor: selectedCondition ? colors.background : colors.primary, borderColor: colors.border }]}
                onPress={() => handleFilterChange('condition', undefined)}
                activeOpacity={0.8}
              >
                <Text style={[styles.filterChipText, { color: selectedCondition ? colors.textSecondary : colors.background }]}>
                  {t('screens.search.allConditions')}
                </Text>
              </TouchableOpacity>
              {conditions.map((condition) => (
                <TouchableOpacity
                  key={condition}
                  style={[
                    styles.filterChip, 
                    { 
                      backgroundColor: selectedCondition === condition ? colors.primary : colors.background,
                      borderColor: colors.border 
                    }
                  ]}
                  onPress={() => handleFilterChange('condition', condition)}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.filterChipText, 
                    { color: selectedCondition === condition ? colors.background : colors.textSecondary }
                  ]}>
                    {t(`products.${condition}`)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: colors.text }]}>
              {t('screens.search.priceRange')}
            </Text>
            <View style={styles.priceContainer}>
              <View style={styles.priceInputContainer}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>
                  {t('screens.search.minPrice')}
                </Text>
                <TextInput
                  style={[styles.priceInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  placeholder="0"
                  placeholderTextColor={colors.textSecondary}
                  value={minPrice}
                  onChangeText={(text) => handleFilterChange('minPrice', text)}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.priceSeparator}>
                <View style={[styles.priceLine, { backgroundColor: colors.border }]} />
                <Text style={[styles.priceSeparatorText, { color: colors.textSecondary }]}>-</Text>
                <View style={[styles.priceLine, { backgroundColor: colors.border }]} />
              </View>
              <View style={styles.priceInputContainer}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>
                  {t('screens.search.maxPrice')}
                </Text>
                <TextInput
                  style={[styles.priceInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  placeholder="∞"
                  placeholderTextColor={colors.textSecondary}
                  value={maxPrice}
                  onChangeText={(text) => handleFilterChange('maxPrice', text)}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={[styles.filterSectionTitle, { color: colors.text }]}>
              {t('common.sort')}
            </Text>
            <View style={styles.sortContainer}>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.sortOption, 
                    { 
                      backgroundColor: sortBy === option.key ? colors.primary : colors.background,
                      borderColor: colors.border 
                    }
                  ]}
                  onPress={() => handleFilterChange('sortBy', option.key)}
                  activeOpacity={0.8}
                >
                  <Ionicons 
                    name={option.icon as any} 
                    size={16} 
                    color={sortBy === option.key ? colors.background : colors.textSecondary} 
                  />
                  <Text style={[
                    styles.sortOptionText, 
                    { color: sortBy === option.key ? colors.background : colors.textSecondary }
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }, [showFilters, categories, locations, selectedCategory, selectedLocation, selectedCondition, sortBy, minPrice, maxPrice, colors, t]);

  const renderResultsHeader = useCallback(() => {
    if (!hasSearched) return null;

    return (
      <View style={[styles.resultsHeader, { backgroundColor: colors.surface }]}>
        <View style={styles.resultsInfo}>
          <Text style={[styles.resultsCount, { color: colors.text }]}>
            {searchResults.length} {t('screens.search.resultsFound')}
          </Text>
          {searchQuery && !route.params?.hideFilters && (
            <Text style={[styles.searchQuery, { color: colors.textSecondary }]}>
              "{searchQuery}"
            </Text>
          )}
        </View>
        {!route.params?.hideFilters && (
          <View style={styles.filterStatus}>
            <Text style={[styles.filterStatusText, { color: colors.textSecondary }]}>
              {t('common.filtersApplied')}
            </Text>
          </View>
        )}
      </View>
    );
  }, [hasSearched, searchResults.length, searchQuery, colors, t, route.params?.hideFilters]);

  const renderProductItem = useCallback(({ item }: { item: Product }) => (
    <View style={styles.productCardContainer}>
      <ProductCard product={item} onPress={handleProductPress} />
    </View>
  ), [handleProductPress]);

  const renderSkeletonItem = useCallback(({ item }: { item: { id: string } }) => (
    <View style={styles.productCardContainer}>
      <ProductCardSkeleton />
    </View>
  ), []);

  const renderItemSeparator = useCallback(() => (
    <View style={styles.itemSeparator} />
  ), []);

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
               if (hasSearched) {
                 performSearch();
               } else {
                 // Retry initial load by resetting state
                 setIsInitialLoading(true);
                 setRetryCount(0);
                 // Trigger a re-render to retry
                 setTimeout(() => {
                   setIsInitialLoading(false);
                 }, 100);
               }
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
  }, [error, retryCount, hasSearched, colors, performSearch]);

  const renderEmptyState = useCallback(() => {
    if (!hasSearched) {
      return (
        <View style={styles.emptyState}>
          <View style={[styles.emptyStateIcon, { backgroundColor: colors.surface }]}>
            <Ionicons name="search" size={48} color={colors.primary} />
          </View>
          <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
            {t('screens.search.startSearching')}
          </Text>
          <Text style={[styles.emptyStateSubtitle, { color: colors.textSecondary }]}>
            {t('screens.search.searchDescription')}
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyState}>
        <View style={[styles.emptyStateIcon, { backgroundColor: colors.surface }]}>
          <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
        </View>
        <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
          {t('screens.search.noResults')}
        </Text>
        <Text style={[styles.emptyStateSubtitle, { color: colors.textSecondary }]}>
          {route.params?.hideFilters 
            ? 'No products found for your search. Try a different search term.'
            : t('screens.search.tryDifferentFilters')
          }
        </Text>
        {!route.params?.hideFilters && (
          <TouchableOpacity
            style={[styles.tryAgainButton, { backgroundColor: colors.primary }]}
            onPress={handleClearFilters}
            activeOpacity={0.8}
          >
            <Text style={[styles.tryAgainText, { color: colors.background }]}>
              {t('screens.search.tryAgain')}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }, [hasSearched, colors, t, handleClearFilters, route.params?.hideFilters]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.surface }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {t('navigation.search')}
          </Text>
          <View style={styles.headerSpacer} />
        </View>
      </View>

                      {(isLoading || isInitialLoading) ? (
          <FlatList
            data={isInitialLoading ? getSkeletonData(8) : getSkeletonData(route.params?.initialQuery ? 4 : 6)}
            renderItem={renderSkeletonItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
              route.params?.hideFilters ? (
                <View style={styles.topSpacing} />
              ) : (
                <View>
                  {renderFiltersHeader()}
                  {renderFilters()}
                </View>
              )
            }
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
            horizontal={false}
            numColumns={1}
            ItemSeparatorComponent={renderItemSeparator}
          />
        ) : (
          <FlatList
            data={searchResults}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
              <View>
                {route.params?.hideFilters && <View style={styles.topSpacing} />}
                {!route.params?.hideFilters && (
                  <>
                    {renderFiltersHeader()}
                    {renderFilters()}
                  </>
                )}
                {renderResultsHeader()}
              </View>
            }
            ListEmptyComponent={error ? renderErrorState() : renderEmptyState()}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
            horizontal={false}
            numColumns={1}
            ItemSeparatorComponent={renderItemSeparator}
            refreshControl={
              <RefreshControl
                refreshing={false}
                onRefresh={performSearch}
                colors={[colors.primary]}
                tintColor={colors.primary}
              />
            }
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
    borderBottomWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flexGrow: 1,
  },
  filtersHeaderContainer: {
    padding: 20,
    gap: 16,
  },
  filterToggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  filterToggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  clearFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  clearFiltersText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filtersContainer: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  filtersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  filtersHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  filtersTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  filtersScroll: {
    maxHeight: 400,
  },
  filterSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  priceInputContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  priceInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  priceSeparator: {
    alignItems: 'center',
    gap: 8,
  },
  priceLine: {
    width: 20,
    height: 1,
  },
  priceSeparatorText: {
    fontSize: 16,
    fontWeight: '700',
  },
  sortContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    minWidth: 120,
  },
  sortOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
  },
  resultsInfo: {
    flex: 1,
  },
  resultsCount: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  searchQuery: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  applyFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  applyFiltersText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterStatus: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  filterStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    minHeight: 400,
  },
  emptyStateIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  tryAgainButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  tryAgainText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.9,
  },
  loadingContainer: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
  },
  itemSeparator: {
    height: 16,
  },
  productCardContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  topSpacing: {
    height: 20,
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

export default SearchScreen;
