import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '../store/hooks/useTranslation';

// ============================================================================
// DATA TYPES & INTERFACES
// ============================================================================

export interface Location {
  id: string;
  name: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  productCount: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  location: Location;
  category: Category;
  images: string[];
  mainImage: string;
  condition: 'new' | 'used' | 'refurbished';
  postedDate: string;
  seller: {
    name: string;
    rating: number;
    verified: boolean;
  };
  features: string[];
  contactInfo: {
    phone?: string;
    whatsapp?: string;
    email?: string;
  };
  isFeatured: boolean;
  isPromoted: boolean;
  views: number;
  favorites: number;
}

export interface SearchFilters {
  query?: string;
  categoryId?: string;
  locationId?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: 'new' | 'used' | 'refurbished';
  sortBy?: 'price_low' | 'price_high' | 'date_newest' | 'date_oldest' | 'relevance';
}

export interface SearchResults {
  products: Product[];
  totalCount: number;
  hasMore: boolean;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const simulateApiDelay = (ms: number = 1000): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

const filterProducts = (products: Product[], filters: SearchFilters): Product[] => {
  let filtered = [...products];

  // Filter by search query
  if (filters.query) {
    const query = filters.query.toLowerCase();
    filtered = filtered.filter(product => 
      product.title.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.name.toLowerCase().includes(query) ||
      product.location.name.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (filters.categoryId) {
    filtered = filtered.filter(product => product.category.id === filters.categoryId);
  }

  // Filter by location
  if (filters.locationId) {
    filtered = filtered.filter(product => product.location.id === filters.locationId);
  }

  // Filter by price range
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(product => product.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(product => product.price <= filters.maxPrice!);
  }

  // Filter by condition
  if (filters.condition) {
    filtered = filtered.filter(product => product.condition === filters.condition);
  }

  return filtered;
};

const sortProducts = (products: Product[], sortBy: string): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'price_low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price_high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'date_newest':
      return sorted.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    case 'date_oldest':
      return sorted.sort((a, b) => new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime());
    case 'relevance':
    default:
      return sorted.sort((a, b) => b.views - a.views);
  }
};

// ============================================================================
// MAIN HOOK
// ============================================================================

export interface UseLocalDataReturn {
  // Data
  categories: Category[];
  locations: Location[];
  products: Product[];
  
  // Search functionality
  searchProducts: (filters: SearchFilters) => Promise<SearchResults>;
  
  // Product operations
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (categoryId: string) => Product[];
  getProductsByLocation: (locationId: string) => Product[];
  getFeaturedProducts: () => Product[];
  getPromotedProducts: () => Product[];
  
  // Category operations
  getCategoryById: (id: string) => Category | undefined;
  
  // Location operations
  getLocationById: (id: string) => Location | undefined;
  
  // Utility functions
  getRandomProducts: (count: number) => Product[];
  getProductsByPriceRange: (minPrice: number, maxPrice: number) => Product[];
}

export function useLocalData(): UseLocalDataReturn {
  const { t } = useTranslation();

  // ============================================================================
  // STATIC DATA (Using t() function for all text)
  // ============================================================================

  const LOCATIONS: Location[] = [
    {
      id: 'beirut',
      name: t('locations.beirut'),
      coordinates: { latitude: 33.8935, longitude: 35.5018 }
    },
    {
      id: 'tripoli',
      name: t('locations.tripoli'),
      coordinates: { latitude: 34.4367, longitude: 35.8344 }
    },
    {
      id: 'saida',
      name: t('locations.saida'),
      coordinates: { latitude: 33.5631, longitude: 35.3688 }
    },
    {
      id: 'tyre',
      name: t('locations.tyre'),
      coordinates: { latitude: 33.2700, longitude: 35.2033 }
    },
    {
      id: 'baalbek',
      name: t('locations.baalbek'),
      coordinates: { latitude: 34.0058, longitude: 36.2181 }
    }
  ];

  const CATEGORIES: Category[] = [
    {
      id: 'mobile-phones',
      name: t('categories.mobilePhones'),
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
      description: t('categories.mobilePhonesDescription'),
      productCount: 5
    },
    {
      id: 'cars',
      name: t('categories.cars'),
      imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
      description: t('categories.carsDescription'),
      productCount: 5
    },
    {
      id: 'apartments',
      name: t('categories.apartments'),
      imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      description: t('categories.apartmentsDescription'),
      productCount: 5
    }
  ];

  const PRODUCTS: Product[] = [
    // Mobile Phones Category
    {
      id: 'iphone-15-pro',
      title: t('products.iphone15Pro.title'),
      description: t('products.iphone15Pro.description'),
      price: 1299,
      currency: 'USD',
      location: LOCATIONS[0], // Beirut
      category: CATEGORIES[0], // Mobile Phones
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop&crop=entropy'
      ],
      mainImage: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-15',
      seller: {
        name: t('sellers.techStoreLebanon'),
        rating: 4.8,
        verified: true
      },
      features: [
        t('products.features.storage256GB'),
        t('products.features.naturalTitanium'),
        t('products.features.a17ProChip'),
        t('products.features.camera48MP'),
        t('products.features.5GReady')
      ],
      contactInfo: {
        phone: '+961-70-123-456',
        whatsapp: '+961-70-123-456',
        email: 'info@techstore.lb'
      },
      isFeatured: true,
      isPromoted: false,
      views: 1247,
      favorites: 89
    },
    {
      id: 'samsung-s24-ultra',
      title: t('products.samsungS24Ultra.title'),
      description: t('products.samsungS24Ultra.description'),
      price: 1199,
      currency: 'USD',
      location: LOCATIONS[1], // Tripoli
      category: CATEGORIES[0], // Mobile Phones
      images: [
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop&crop=face'
      ],
      mainImage: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-20',
      seller: {
        name: t('sellers.mobileWorld'),
        rating: 4.6,
        verified: true
      },
      features: [
        t('products.features.storage512GB'),
        t('products.features.sPenIncluded'),
        t('products.features.camera200MP'),
        t('products.features.battery5000mAh'),
        t('products.features.5G')
      ],
      contactInfo: {
        phone: '+961-71-987-654',
        whatsapp: '+961-71-987-654'
      },
      isFeatured: false,
      isPromoted: true,
      views: 892,
      favorites: 67
    },
    {
      id: 'pixel-8-pro',
      title: t('products.pixel8Pro.title'),
      description: t('products.pixel8Pro.description'),
      price: 899,
      currency: 'USD',
      location: LOCATIONS[2], // Saida
      category: CATEGORIES[0], // Mobile Phones
      images: [
        'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-18',
      seller: {
        name: t('sellers.digitalHub'),
        rating: 4.4,
        verified: false
      },
      features: [
        t('products.features.storage256GB'),
        t('products.features.aiCamera'),
        t('products.features.googleAssistant'),
        t('products.features.fastCharging'),
        t('products.features.waterResistant')
      ],
      contactInfo: {
        phone: '+961-76-555-123',
        email: 'sales@digitalhub.lb'
      },
      isFeatured: false,
      isPromoted: false,
      views: 456,
      favorites: 23
    },
    {
      id: 'oneplus-12',
      title: t('products.oneplus12.title'),
      description: t('products.oneplus12.description'),
      price: 799,
      currency: 'USD',
      location: LOCATIONS[3], // Tyre
      category: CATEGORIES[0], // Mobile Phones
      images: [
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-22',
      seller: {
        name: t('sellers.techZone'),
        rating: 4.7,
        verified: true
      },
      features: [
        t('products.features.storage128GB'),
        t('products.features.hasselbladCamera'),
        t('products.features.charging100W'),
        t('products.features.display120Hz'),
        t('products.features.5G')
      ],
      contactInfo: {
        phone: '+961-78-333-777',
        whatsapp: '+961-78-333-777'
      },
      isFeatured: true,
      isPromoted: false,
      views: 678,
      favorites: 45
    },
    {
      id: 'xiaomi-14-pro',
      title: t('products.xiaomi14Pro.title'),
      description: t('products.xiaomi14Pro.description'),
      price: 699,
      currency: 'USD',
      location: LOCATIONS[4], // Baalbek
      category: CATEGORIES[0], // Mobile Phones
      images: [
        'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=400&h=300&fit=crop',
      condition: 'refurbished',
      postedDate: '2024-01-25',
      seller: {
        name: t('sellers.mobileExpress'),
        rating: 4.3,
        verified: true
      },
      features: [
        t('products.features.storage256GB'),
        t('products.features.leicaOptics'),
        t('products.features.snapdragon8Gen3'),
        t('products.features.charging67W'),
        t('products.features.5G')
      ],
      contactInfo: {
        phone: '+961-79-111-999',
        whatsapp: '+961-79-111-999'
      },
      isFeatured: false,
      isPromoted: false,
      views: 334,
      favorites: 18
    },

    // Cars Category
    {
      id: 'bmw-x5-2023',
      title: t('products.bmwX52023.title'),
      description: t('products.bmwX52023.description'),
      price: 85000,
      currency: 'USD',
      location: LOCATIONS[0], // Beirut
      category: CATEGORIES[1], // Cars
      images: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop&crop=face'
      ],
      mainImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-10',
      seller: {
        name: t('sellers.bmwLebanon'),
        rating: 4.9,
        verified: true
      },
      features: [
        t('products.features.engine3L'),
        t('products.features.awd'),
        t('products.features.leatherInterior'),
        t('products.features.panoramicRoof'),
        t('products.features.premiumSound')
      ],
      contactInfo: {
        phone: '+961-1-234-567',
        email: 'sales@bmwlebanon.lb'
      },
      isFeatured: true,
      isPromoted: true,
      views: 2156,
      favorites: 156
    },
    {
      id: 'mercedes-c200',
      title: t('products.mercedesC200.title'),
      description: t('products.mercedesC200.description'),
      price: 45000,
      currency: 'USD',
      location: LOCATIONS[1], // Tripoli
      category: CATEGORIES[1], // Cars
      images: [
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-12',
      seller: {
        name: t('sellers.mercedesPremium'),
        rating: 4.7,
        verified: true
      },
      features: [
        t('products.features.engine2L'),
        t('products.features.amgStyling'),
        t('products.features.mbuxSystem'),
        t('products.features.ledHeadlights'),
        t('products.features.keylessGo')
      ],
      contactInfo: {
        phone: '+961-6-789-012',
        whatsapp: '+961-6-789-012'
      },
      isFeatured: false,
      isPromoted: true,
      views: 1432,
      favorites: 98
    },
    {
      id: 'audi-a4-2021',
      title: t('products.audiA42021.title'),
      description: t('products.audiA42021.description'),
      price: 38000,
      currency: 'USD',
      location: LOCATIONS[2], // Saida
      category: CATEGORIES[1], // Cars
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-15',
      seller: {
        name: t('sellers.audiCenter'),
        rating: 4.5,
        verified: true
      },
      features: [
        t('products.features.engine2L'),
        t('products.features.quattroAwd'),
        t('products.features.virtualCockpit'),
        t('products.features.mmiNavigation'),
        t('products.features.sportSeats')
      ],
      contactInfo: {
        phone: '+961-7-456-789',
        email: 'info@audicenter.lb'
      },
      isFeatured: false,
      isPromoted: false,
      views: 987,
      favorites: 67
    },
    {
      id: 'toyota-camry-2023',
      title: t('products.toyotaCamry2023.title'),
      description: t('products.toyotaCamry2023.description'),
      price: 32000,
      currency: 'USD',
      location: LOCATIONS[3], // Tyre
      category: CATEGORIES[1], // Cars
      images: [
        'https://images.unsplash.com/photo-1621007947382-bb3c3994ca3b?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1621007947382-bb3c3994ca3b?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-18',
      seller: {
        name: t('sellers.toyotaLebanon'),
        rating: 4.8,
        verified: true
      },
      features: [
        t('products.features.engine2.5L'),
        t('products.features.toyotaSafetySense'),
        t('products.features.appleCarPlay'),
        t('products.features.blindSpotMonitor'),
        t('products.features.laneDeparture')
      ],
      contactInfo: {
        phone: '+961-5-123-456',
        whatsapp: '+961-5-123-456'
      },
      isFeatured: true,
      isPromoted: false,
      views: 1123,
      favorites: 89
    },
    {
      id: 'honda-crv-2022',
      title: t('products.hondaCrv2022.title'),
      description: t('products.hondaCrv2022.description'),
      price: 28000,
      currency: 'USD',
      location: LOCATIONS[4], // Baalbek
      category: CATEGORIES[1], // Cars
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-20',
      seller: {
        name: t('sellers.hondaMotors'),
        rating: 4.4,
        verified: false
      },
      features: [
        t('products.features.engine1.5L'),
        t('products.features.hondaSensing'),
        t('products.features.powerTailgate'),
        t('products.features.dualZoneAC'),
        t('products.features.leatherSeats')
      ],
      contactInfo: {
        phone: '+961-8-987-654',
        whatsapp: '+961-8-987-654'
      },
      isFeatured: false,
      isPromoted: false,
      views: 756,
      favorites: 45
    },

    // Apartments Category
    {
      id: 'beirut-luxury-apartment',
      title: t('products.beirutLuxuryApartment.title'),
      description: t('products.beirutLuxuryApartment.description'),
      price: 450000,
      currency: 'USD',
      location: LOCATIONS[0], // Beirut
      category: CATEGORIES[2], // Apartments
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop&crop=face'
      ],
      mainImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-05',
      seller: {
        name: t('sellers.beirutRealEstate'),
        rating: 4.9,
        verified: true
      },
      features: [
        t('products.features.bedrooms3'),
        t('products.features.bathrooms2'),
        t('products.features.seaView'),
        t('products.features.balcony'),
        t('products.features.parking'),
        t('products.features.elevator')
      ],
      contactInfo: {
        phone: '+961-1-111-222',
        email: 'info@beirutrealestate.lb'
      },
      isFeatured: true,
      isPromoted: true,
      views: 3456,
      favorites: 234
    },
    {
      id: 'tripoli-family-apartment',
      title: t('products.tripoliFamilyApartment.title'),
      description: t('products.tripoliFamilyApartment.description'),
      price: 180000,
      currency: 'USD',
      location: LOCATIONS[1], // Tripoli
      category: CATEGORIES[2], // Apartments
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-08',
      seller: {
        name: t('sellers.tripoliProperties'),
        rating: 4.6,
        verified: true
      },
      features: [
        t('products.features.bedrooms4'),
        t('products.features.bathrooms3'),
        t('products.features.privateGarden'),
        t('products.features.parking2'),
        t('products.features.storageRoom')
      ],
      contactInfo: {
        phone: '+961-6-333-444',
        whatsapp: '+961-6-333-444'
      },
      isFeatured: false,
      isPromoted: true,
      views: 1897,
      favorites: 123
    },
    {
      id: 'saida-beach-apartment',
      title: t('products.saidaBeachApartment.title'),
      description: t('products.saidaBeachApartment.description'),
      price: 220000,
      currency: 'USD',
      location: LOCATIONS[2], // Saida
      category: CATEGORIES[2], // Apartments
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d38388?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d38388?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-12',
      seller: {
        name: t('sellers.saidaCoastalRealty'),
        rating: 4.7,
        verified: true
      },
      features: [
        t('products.features.bedrooms2'),
        t('products.features.bathrooms2'),
        t('products.features.beachfront'),
        t('products.features.terrace'),
        t('products.features.securitySystem'),
        t('products.features.poolAccess')
      ],
      contactInfo: {
        phone: '+961-7-555-666',
        email: 'sales@saidacoastal.lb'
      },
      isFeatured: true,
      isPromoted: false,
      views: 2345,
      favorites: 167
    },
    {
      id: 'tyre-modern-apartment',
      title: t('products.tyreModernApartment.title'),
      description: t('products.tyreModernApartment.description'),
      price: 95000,
      currency: 'USD',
      location: LOCATIONS[3], // Tyre
      category: CATEGORIES[2], // Apartments
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      condition: 'new',
      postedDate: '2024-01-16',
      seller: {
        name: t('sellers.tyreUrbanLiving'),
        rating: 4.3,
        verified: false
      },
      features: [
        t('products.features.bedrooms1'),
        t('products.features.bathrooms1'),
        t('products.features.openKitchen'),
        t('products.features.balcony'),
        t('products.features.undergroundParking')
      ],
      contactInfo: {
        phone: '+961-7-777-888',
        whatsapp: '+961-7-777-888'
      },
      isFeatured: false,
      isPromoted: false,
      views: 678,
      favorites: 34
    },
    {
      id: 'baalbek-historic-apartment',
      title: t('products.baalbekHistoricApartment.title'),
      description: t('products.baalbekHistoricApartment.description'),
      price: 120000,
      currency: 'USD',
      location: LOCATIONS[4], // Baalbek
      category: CATEGORIES[2], // Apartments
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
      ],
      mainImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      condition: 'used',
      postedDate: '2024-01-22',
      seller: {
        name: t('sellers.baalbekHeritageProperties'),
        rating: 4.5,
        verified: true
      },
      features: [
        t('products.features.bedrooms2'),
        t('products.features.bathrooms1'),
        t('products.features.historicBuilding'),
        t('products.features.courtyard'),
        t('products.features.traditionalArchitecture')
      ],
      contactInfo: {
        phone: '+961-8-999-000',
        email: 'info@baalbekheritage.lb'
      },
      isFeatured: false,
      isPromoted: false,
      views: 445,
      favorites: 28
    }
  ];

  // ============================================================================
  // SEARCH FUNCTIONALITY
  // ============================================================================
  
  const searchProducts = async (filters: SearchFilters): Promise<SearchResults> => {
    try {
      // Simulate API delay
      await simulateApiDelay(800);
      
      // Apply filters
      let filtered = filterProducts(PRODUCTS, filters);
      
      // Apply sorting
      if (filters.sortBy) {
        filtered = sortProducts(filtered, filters.sortBy);
      } else {
        // Default sort by relevance
        filtered = sortProducts(filtered, 'relevance');
      }
      
      return {
        products: filtered,
        totalCount: filtered.length,
        hasMore: false // Since this is local data
      };
    } catch (error) {
      console.error('Error searching products:', error);
      throw new Error('Failed to search products');
    }
  };

  // ============================================================================
  // PRODUCT OPERATIONS
  // ============================================================================
  
  const getProductById = useCallback((id: string): Product | undefined => {
    return PRODUCTS.find(product => product.id === id);
  }, []);

  const getProductsByCategory = useCallback((categoryId: string): Product[] => {
    return PRODUCTS.filter(product => product.category.id === categoryId);
  }, []);

  const getProductsByLocation = useCallback((locationId: string): Product[] => {
    return PRODUCTS.filter(product => product.location.id === locationId);
  }, []);

  const getFeaturedProducts = useCallback((): Product[] => {
    return PRODUCTS.filter(product => product.isFeatured);
  }, []);

  const getPromotedProducts = useCallback((): Product[] => {
    return PRODUCTS.filter(product => product.isPromoted);
  }, []);

  // ============================================================================
  // CATEGORY OPERATIONS
  // ============================================================================
  
  const getCategoryById = useCallback((id: string): Category | undefined => {
    return CATEGORIES.find(category => category.id === id);
  }, []);

  // ============================================================================
  // LOCATION OPERATIONS
  // ============================================================================
  
  const getLocationById = useCallback((id: string): Location | undefined => {
    return LOCATIONS.find(location => location.id === id);
  }, []);

  // ============================================================================
  // UTILITY FUNCTIONS
  // ============================================================================
  
  const getRandomProducts = useCallback((count: number): Product[] => {
    const shuffled = [...PRODUCTS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, PRODUCTS.length));
  }, []);

  const getProductsByPriceRange = useCallback((minPrice: number, maxPrice: number): Product[] => {
    return PRODUCTS.filter(product => 
      product.price >= minPrice && product.price <= maxPrice
    );
  }, []);

  // ============================================================================
  // RETURN OBJECT
  // ============================================================================
  
  return {
    // Data
    categories: CATEGORIES,
    locations: LOCATIONS,
    products: PRODUCTS,
    
    // Search functionality
    searchProducts,
    
    // Product operations
    getProductById,
    getProductsByCategory,
    getProductsByLocation,
    getFeaturedProducts,
    getPromotedProducts,
    
    // Category operations
    getCategoryById,
    
    // Location operations
    getLocationById,
    
    // Utility functions
    getRandomProducts,
    getProductsByPriceRange
  };
}

export default useLocalData;
