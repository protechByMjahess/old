import React, { useState, useCallback } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, FlatList, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useLocalData } from '../../hooks/useLocalData';
import { SearchBar, CategoryCard, ProductCard, SectionHeader } from '../../components';
import { Category, Product } from '../../hooks/useLocalData';

type HomeScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'SearchScreen' | 'AdDetailsScreen'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, isRTL } = useTranslation();
  const { categories, getRandomProducts, getFeaturedProducts, getProductsByCategory } = useLocalData();
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = useCallback((query: string) => {
    try {
      setSearchQuery(query);
      navigation.navigate('SearchScreen', { 
        initialQuery: query,
        searchIn: 'all'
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

  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const renderCategoryItem = useCallback(({ item }: { item: Category }) => (
    <CategoryCard 
      category={item} 
      onPress={handleCategoryPress}
      compact={true}
    />
  ), [handleCategoryPress]);

  const renderProductItem = useCallback(({ item }: { item: Product }) => (
    <ProductCard 
      product={item} 
      onPress={handleProductPress}
      compact={true}
    />
  ), [handleProductPress]);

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

  const renderCategoriesSection = useCallback(() => (
    <View style={styles.section}>
      <SectionHeader 
        title={t('navigation.categories')}
        onSeeAll={handleSeeAllCategories}
        showSeeAll={true}
      />
      <FlatList
        data={categories}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  ), [categories, renderCategoryItem, handleSeeAllCategories, t]);

  const renderFeaturedProductsSection = useCallback(() => {
    const featuredProducts = getFeaturedProducts().slice(0, 5);
    
    return (
      <View style={styles.section}>
        <SectionHeader 
          title={t('products.featured')}
          onSeeAll={handleSeeAllProducts}
          showSeeAll={true}
        />
        <FlatList
          data={featuredProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsList}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    );
  }, [getFeaturedProducts, renderProductItem, handleSeeAllProducts, t]);

  const renderCategoryProductsSection = useCallback((category: Category) => {
    const categoryProducts = getProductsByCategory(category.id).slice(0, 5);
    
    if (categoryProducts.length === 0) return null;
    
    return (
      <View key={category.id} style={styles.section}>
        <SectionHeader 
          title={category.name}
          onSeeAll={() => handleCategoryPress(category)}
          showSeeAll={true}
        />
        <FlatList
          data={categoryProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsList}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
    );
  }, [getProductsByCategory, renderProductItem, handleCategoryPress]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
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
});

export default HomeScreen;
