import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, FlatList, TouchableOpacity, TextInput, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useLocalData } from '../../hooks/useLocalData';
import { ProductCard, CategoryCard } from '../../components';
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
  const [hasSearched, setHasSearched] = useState(false);

  const conditions = ['new', 'used', 'refurbished'];
  const sortOptions = [
    { key: 'relevance', label: t('common.search') },
    { key: 'price_low', label: t('screens.search.priceLowToHigh') },
    { key: 'price_high', label: t('screens.search.priceHighToLow') },
    { key: 'date_newest', label: t('screens.search.newestFirst') },
    { key: 'date_oldest', label: t('screens.search.oldestFirst') }
  ];

  useEffect(() => {
    if (route.params?.searchIn === 'category' && route.params?.categoryId) {
      const categoryProducts = getProductsByCategory(route.params.categoryId);
      setSearchResults(categoryProducts);
      setHasSearched(true);
    } else if (route.params?.searchIn === 'categories') {
      setSearchResults([]);
      setHasSearched(false);
    } else if (route.params?.searchIn === 'products') {
      performSearch();
    }
  }, [route.params, getProductsByCategory]);

  const performSearch = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasSearched(true);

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
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery, selectedCategory, selectedLocation, minPrice, maxPrice, selectedCondition, sortBy, searchProducts]);

  const handleSearch = useCallback(() => {
    performSearch();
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
      performSearch();
    } catch (error) {
      console.error('Category selection error:', error);
    }
  }, [performSearch]);

  const renderSearchHeader = useCallback(() => (
    <View style={[styles.searchHeader, { backgroundColor: colors.surface }]}>
      <View style={[styles.searchInputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: colors.text, textAlign: isRTL ? 'right' : 'left' }]}
          placeholder={t('screens.search.searchPlaceholder')}
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={[styles.searchButton, { backgroundColor: colors.primary }]}
        onPress={handleSearch}
        activeOpacity={0.8}
      >
        <Text style={[styles.searchButtonText, { color: colors.background }]}>
          {t('common.search')}
        </Text>
      </TouchableOpacity>
    </View>
  ), [searchQuery, handleSearch, colors, isRTL, t]);

  const renderFilters = useCallback(() => (
    <View style={[styles.filtersContainer, { backgroundColor: colors.surface }]}>
      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.background, borderColor: colors.border }]}
          onPress={() => setSelectedCategory(undefined)}
          activeOpacity={0.8}
        >
          <Text style={[styles.filterButtonText, { color: selectedCategory ? colors.textSecondary : colors.primary }]}>
            {t('screens.search.allCategories')}
          </Text>
        </TouchableOpacity>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.filterButton, 
              { 
                backgroundColor: selectedCategory === category.id ? colors.primary : colors.background,
                borderColor: colors.border 
              }
            ]}
            onPress={() => setSelectedCategory(category.id)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.filterButtonText, 
              { color: selectedCategory === category.id ? colors.background : colors.textSecondary }
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.background, borderColor: colors.border }]}
          onPress={() => setSelectedLocation(undefined)}
          activeOpacity={0.8}
        >
          <Text style={[styles.filterButtonText, { color: selectedLocation ? colors.textSecondary : colors.primary }]}>
            {t('screens.search.allLocations')}
          </Text>
        </TouchableOpacity>
        {locations.map((location) => (
          <TouchableOpacity
            key={location.id}
            style={[
              styles.filterButton, 
              { 
                backgroundColor: selectedLocation === location.id ? colors.primary : colors.background,
                borderColor: colors.border 
              }
            ]}
            onPress={() => setSelectedLocation(location.id)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.filterButtonText, 
              { color: selectedLocation === location.id ? colors.background : colors.textSecondary }
            ]}>
              {location.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.background, borderColor: colors.border }]}
          onPress={() => setSelectedCondition(undefined)}
          activeOpacity={0.8}
        >
          <Text style={[styles.filterButtonText, { color: selectedCondition ? colors.textSecondary : colors.primary }]}>
            {t('screens.search.allConditions')}
          </Text>
        </TouchableOpacity>
        {conditions.map((condition) => (
          <TouchableOpacity
            key={condition}
            style={[
              styles.filterButton, 
              { 
                backgroundColor: selectedCondition === condition ? colors.primary : colors.background,
                borderColor: colors.border 
              }
            ]}
            onPress={() => setSelectedCondition(condition)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.filterButtonText, 
              { color: selectedCondition === condition ? colors.background : colors.textSecondary }
            ]}>
              {t(`products.${condition}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.priceContainer}>
        <TextInput
          style={[styles.priceInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
          placeholder={t('screens.search.minPrice')}
          placeholderTextColor={colors.textSecondary}
          value={minPrice}
          onChangeText={setMinPrice}
          keyboardType="numeric"
        />
        <Text style={[styles.priceSeparator, { color: colors.textSecondary }]}>-</Text>
        <TextInput
          style={[styles.priceInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
          placeholder={t('screens.search.maxPrice')}
          placeholderTextColor={colors.textSecondary}
          value={maxPrice}
          onChangeText={setMaxPrice}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.sortContainer}>
        <Text style={[styles.sortLabel, { color: colors.textSecondary }]}>
          {t('common.sort')}:
        </Text>
        {sortOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.sortButton, 
              { 
                backgroundColor: sortBy === option.key ? colors.primary : colors.background,
                borderColor: colors.border 
              }
            ]}
            onPress={() => setSortBy(option.key)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.sortButtonText, 
              { color: sortBy === option.key ? colors.background : colors.textSecondary }
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.clearFiltersButton, { backgroundColor: colors.error }]}
        onPress={handleClearFilters}
        activeOpacity={0.8}
      >
        <Text style={[styles.clearFiltersText, { color: colors.background }]}>
          {t('screens.search.clearFilters')}
        </Text>
      </TouchableOpacity>
    </View>
  ), [categories, locations, selectedCategory, selectedLocation, selectedCondition, sortBy, minPrice, maxPrice, colors, t]);

  const renderProductItem = useCallback(({ item }: { item: Product }) => (
    <ProductCard product={item} onPress={handleProductPress} />
  ), [handleProductPress]);

  const renderEmptyState = useCallback(() => {
    if (!hasSearched) {
      return (
        <View style={styles.emptyState}>
          <Ionicons name="search" size={64} color={colors.textSecondary} />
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
        <Ionicons name="search-outline" size={64} color={colors.textSecondary} />
        <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
          {t('screens.search.noResults')}
        </Text>
        <Text style={[styles.emptyStateSubtitle, { color: colors.textSecondary }]}>
          {t('screens.search.tryDifferentFilters')}
        </Text>
      </View>
    );
  }, [hasSearched, colors, t]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {t('navigation.search')}
          </Text>
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: colors.surface }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={searchResults}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            {renderSearchHeader()}
            {renderFilters()}
          </View>
        }
        ListEmptyComponent={renderEmptyState()}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={performSearch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />

      {isLoading && (
        <View style={[styles.loadingOverlay, { backgroundColor: colors.background }]}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            {t('common.loading')}
          </Text>
        </View>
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
  contentContainer: {
    flexGrow: 1,
  },
  searchHeader: {
    padding: 16,
    gap: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  searchButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  filtersContainer: {
    padding: 16,
    gap: 16,
  },
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 14,
  },
  priceSeparator: {
    fontSize: 16,
    fontWeight: '600',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  sortLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  clearFiltersButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  clearFiltersText: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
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
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});

export default SearchScreen;
