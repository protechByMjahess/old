import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, Image, Linking, Dimensions } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeStackTabParamList } from '../../navigation/types';
import { useTheme } from '../../store/hooks/useTheme';
import { useTranslation } from '../../store/hooks/useTranslation';
import { useLocalData } from '../../hooks/useLocalData';
import { Product } from '../../hooks/useLocalData';

type AdDetailsScreenNavigationProp = StackNavigationProp<HomeStackTabParamList, 'AdDetailsScreen'>;
type AdDetailsScreenRouteProp = RouteProp<HomeStackTabParamList, 'AdDetailsScreen'>;

const { width: screenWidth } = Dimensions.get('window');

const AdDetailsScreen = () => {
  const navigation = useNavigation<AdDetailsScreenNavigationProp>();
  const route = useRoute<AdDetailsScreenRouteProp>();
  const { colors, isDarkMode } = useTheme();
  const { t, isRTL } = useTranslation();
  const { getProductById } = useLocalData();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = getProductById(route.params.adId);

  const handleImagePress = useCallback((index: number) => {
    try {
      setCurrentImageIndex(index);
    } catch (error) {
      console.error('Image selection error:', error);
    }
  }, []);

  const handleFavorite = useCallback(() => {
    try {
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Favorite toggle error:', error);
    }
  }, [isFavorite]);

  const handleContact = useCallback(async (type: 'phone' | 'whatsapp' | 'email', value: string) => {
    try {
      switch (type) {
        case 'phone':
          await Linking.openURL(`tel:${value}`);
          break;
        case 'whatsapp':
          await Linking.openURL(`whatsapp://send?phone=${value}`);
          break;
        case 'email':
          await Linking.openURL(`mailto:${value}`);
          break;
      }
    } catch (error) {
      console.error('Contact action error:', error);
    }
  }, []);

  const formatPrice = (price: number, currency: string) => {
    try {
      return `${currency} ${price.toLocaleString()}`;
    } catch (error) {
      return `${currency} ${price}`;
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch (error) {
      return dateString;
    }
  };

  if (!product) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar 
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={colors.background}
        />
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color={colors.error} />
          <Text style={[
            styles.errorText, 
            { 
              color: colors.text,
              textAlign: isRTL ? 'right' : 'left'
            }
          ]}>
            {t('screens.adDetails.productNotFound')}
          </Text>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.primary }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text style={[styles.backButtonText, { color: colors.background }]}>
              {t('common.back')}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={[
          styles.headerContent,
          { flexDirection: isRTL ? 'row-reverse' : 'row' }
        ]}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: colors.surface }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isRTL ? "arrow-forward" : "arrow-back"} 
              size={24} 
              color={colors.text} 
            />
          </TouchableOpacity>
          <Text style={[
            styles.headerTitle, 
            { 
              color: colors.text,
              textAlign: isRTL ? 'right' : 'left',
              marginLeft: isRTL ? 16 : 16,
              marginRight: isRTL ? 16 : 16
            }
          ]} numberOfLines={1}>
            {product.title}
          </Text>
          <TouchableOpacity
            style={[styles.favoriteButton, { backgroundColor: colors.surface }]}
            onPress={handleFavorite}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={24} 
              color={isFavorite ? colors.error : colors.text} 
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageSection}>
          <Image 
            source={{ uri: product.images[currentImageIndex] || product.mainImage }} 
            style={styles.mainImage}
            resizeMode="cover"
          />
          {product.isFeatured && (
            <View style={[
              styles.featuredBadge, 
              { 
                backgroundColor: colors.accent,
                left: isRTL ? undefined : 16,
                right: isRTL ? 16 : undefined
              }
            ]}>
              <Text style={[styles.featuredText, { color: colors.background }]}>
                {t('products.featured')}
              </Text>
            </View>
          )}
          {product.isPromoted && (
            <View style={[
              styles.promotedBadge, 
              { 
                backgroundColor: colors.primary,
                left: isRTL ? 16 : undefined,
                right: isRTL ? undefined : 16
              }
            ]}>
              <Text style={[styles.promotedText, { color: colors.background }]}>
                {t('products.promoted')}
              </Text>
            </View>
          )}
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbnailContainer}
          >
            {product.images.map((image, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.thumbnail, 
                  { 
                    borderColor: currentImageIndex === index ? colors.primary : colors.border,
                    backgroundColor: colors.surface
                  }
                ]}
                onPress={() => handleImagePress(index)}
                activeOpacity={0.8}
              >
                <Image source={{ uri: image }} style={styles.thumbnailImage} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={[styles.content, { backgroundColor: colors.surface }]}>
          <View style={styles.titleSection}>
            <Text style={[
              styles.title, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]} numberOfLines={3}>
              {product.title}
            </Text>
            <Text style={[
              styles.price, 
              { 
                color: colors.primary,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {formatPrice(product.price, product.currency)}
            </Text>
          </View>

          <View style={[styles.metaSection, { borderTopColor: colors.border }]}>
            <View style={[
              styles.metaRow,
              { flexDirection: isRTL ? 'row-reverse' : 'row' }
            ]}>
              <View style={[
                styles.metaItem,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Ionicons name="location" size={20} color={colors.textSecondary} />
                <Text style={[
                  styles.metaText, 
                  { 
                    color: colors.textSecondary,
                    marginLeft: isRTL ? 0 : 8,
                    marginRight: isRTL ? 8 : 0,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {product.location.name}
                </Text>
              </View>
              <View style={[
                styles.metaItem,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Ionicons name="calendar" size={20} color={colors.textSecondary} />
                <Text style={[
                  styles.metaText, 
                  { 
                    color: colors.textSecondary,
                    marginLeft: isRTL ? 0 : 8,
                    marginRight: isRTL ? 8 : 0,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {formatDate(product.postedDate)}
                </Text>
              </View>
            </View>
            <View style={[
              styles.metaRow,
              { flexDirection: isRTL ? 'row-reverse' : 'row' }
            ]}>
              <View style={[
                styles.metaItem,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Ionicons name="eye" size={20} color={colors.textSecondary} />
                <Text style={[
                  styles.metaText, 
                  { 
                    color: colors.textSecondary,
                    marginLeft: isRTL ? 0 : 8,
                    marginRight: isRTL ? 8 : 0,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {product.views} {t('products.views')}
                </Text>
              </View>
              <View style={[
                styles.metaItem,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Ionicons name="heart" size={20} color={colors.textSecondary} />
                <Text style={[
                  styles.metaText, 
                  { 
                    color: colors.textSecondary,
                    marginLeft: isRTL ? 0 : 8,
                    marginRight: isRTL ? 8 : 0,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {product.favorites} {t('products.favorites')}
                </Text>
              </View>
            </View>
          </View>

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.sectionTitle, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {t('products.condition')}
            </Text>
            <View style={[
              styles.conditionBadge, 
              { 
                backgroundColor: colors.primary,
                alignSelf: isRTL ? 'flex-end' : 'flex-start'
              }
            ]}>
              <Text style={[styles.conditionText, { color: colors.background }]}>
                {t(`products.${product.condition}`)}
              </Text>
            </View>
          </View>

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.sectionTitle, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {t('products.description')}
            </Text>
            <Text style={[
              styles.description, 
              { 
                color: colors.textSecondary,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {product.description}
            </Text>
          </View>

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.sectionTitle, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {t('products.featuresLabel')}
            </Text>
            {product.features.map((feature, index) => (
              <View key={index} style={[
                styles.featureItem,
                { flexDirection: isRTL ? 'row-reverse' : 'row' }
              ]}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={[
                  styles.featureText, 
                  { 
                    color: colors.textSecondary,
                    marginLeft: isRTL ? 0 : 12,
                    marginRight: isRTL ? 12 : 0,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {feature}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.sectionTitle, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {t('products.seller')}
            </Text>
            <View style={[
              styles.sellerInfo,
              { flexDirection: isRTL ? 'row-reverse' : 'row' }
            ]}>
              <View style={styles.sellerDetails}>
                <Text style={[
                  styles.sellerName, 
                  { 
                    color: colors.text,
                    textAlign: isRTL ? 'right' : 'left'
                  }
                ]}>
                  {product.seller.name}
                </Text>
                <View style={[
                  styles.sellerMeta,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' }
                ]}>
                  <View style={[
                    styles.ratingContainer,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' }
                  ]}>
                    <Ionicons name="star" size={16} color={colors.warning} />
                    <Text style={[
                      styles.rating, 
                      { 
                        color: colors.textSecondary,
                        marginLeft: isRTL ? 0 : 4,
                        marginRight: isRTL ? 4 : 0
                      }
                    ]}>
                      {product.seller.rating}
                    </Text>
                  </View>
                  {product.seller.verified && (
                    <View style={[
                      styles.verifiedContainer,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' }
                    ]}>
                      <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                      <Text style={[
                        styles.verifiedText, 
                        { 
                          color: colors.success,
                          marginLeft: isRTL ? 0 : 4,
                          marginRight: isRTL ? 4 : 0
                        }
                      ]}>
                        {t('products.verified')}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.sectionTitle, 
              { 
                color: colors.text,
                textAlign: isRTL ? 'right' : 'left'
              }
            ]}>
              {t('products.contactInfo')}
            </Text>
            <View style={[
              styles.contactButtons,
              { flexDirection: isRTL ? 'row-reverse' : 'row' }
            ]}>
              {product.contactInfo.phone && (
                <TouchableOpacity
                  style={[
                    styles.contactButton, 
                    { 
                      backgroundColor: colors.success,
                      flexDirection: isRTL ? 'row-reverse' : 'row'
                    }
                  ]}
                  onPress={() => handleContact('phone', product.contactInfo.phone!)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="call" size={20} color={colors.background} />
                  <Text style={[
                    styles.contactButtonText, 
                    { 
                      color: colors.background,
                      marginLeft: isRTL ? 0 : 8,
                      marginRight: isRTL ? 8 : 0
                    }
                  ]}>
                    {t('screens.adDetails.call')}
                  </Text>
                </TouchableOpacity>
              )}
              {product.contactInfo.whatsapp && (
                <TouchableOpacity
                  style={[
                    styles.contactButton, 
                    { 
                      backgroundColor: colors.success,
                      flexDirection: isRTL ? 'row-reverse' : 'row'
                    }
                  ]}
                  onPress={() => handleContact('whatsapp', product.contactInfo.whatsapp!)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="logo-whatsapp" size={20} color={colors.background} />
                  <Text style={[
                    styles.contactButtonText, 
                    { 
                      color: colors.background,
                      marginLeft: isRTL ? 0 : 8,
                      marginRight: isRTL ? 8 : 0
                    }
                  ]}>
                    WhatsApp
                  </Text>
                </TouchableOpacity>
              )}
              {product.contactInfo.email && (
                <TouchableOpacity
                  style={[
                    styles.contactButton, 
                    { 
                      backgroundColor: colors.primary,
                      flexDirection: isRTL ? 'row-reverse' : 'row'
                    }
                  ]}
                  onPress={() => handleContact('email', product.contactInfo.email!)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="mail" size={20} color={colors.background} />
                  <Text style={[
                    styles.contactButtonText, 
                    { 
                      color: colors.background,
                      marginLeft: isRTL ? 0 : 8,
                      marginRight: isRTL ? 8 : 0
                    }
                  ]}>
                    {t('screens.adDetails.email')}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageSection: {
    position: 'relative',
  },
  mainImage: {
    width: screenWidth,
    height: 300,
  },
  featuredBadge: {
    position: 'absolute',
    top: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  featuredText: {
    fontSize: 12,
    fontWeight: '600',
  },
  promotedBadge: {
    position: 'absolute',
    top: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  promotedText: {
    fontSize: 12,
    fontWeight: '600',
  },
  thumbnailContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    borderWidth: 2,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  content: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
  },
  titleSection: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    lineHeight: 30,
  },
  price: {
    fontSize: 28,
    fontWeight: '800',
  },
  metaSection: {
    borderTopWidth: 1,
    paddingTop: 20,
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaText: {
    fontSize: 16,
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  conditionBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  conditionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  featureItem: {
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    flex: 1,
  },
  sellerInfo: {
    alignItems: 'center',
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sellerMeta: {
    alignItems: 'center',
    gap: 16,
  },
  ratingContainer: {
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
  },
  verifiedContainer: {
    alignItems: 'center',
  },
  verifiedText: {
    fontSize: 14,
    fontWeight: '600',
  },
  contactButtons: {
    flexWrap: 'wrap',
    gap: 12,
  },
  contactButton: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 120,
    justifyContent: 'center',
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AdDetailsScreen;
