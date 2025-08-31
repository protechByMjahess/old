# Data Models Documentation

## Overview
This document defines all data models, interfaces, and types used throughout the OLX Classifieds App. The data models are designed to be type-safe, scalable, and follow enterprise-grade patterns for data management.

## 🏗️ Core Data Models

### User Model
```typescript
interface User {
  id: string;
  username: string;
  email?: string;
  phone?: string;
  profile?: UserProfile;
  preferences?: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

interface UserProfile {
  firstName?: string;
  lastName?: string;
  avatar?: string;
  bio?: string;
  location?: Location;
  rating?: number;
  reviewCount?: number;
}

interface UserPreferences {
  language: 'en' | 'ar';
  theme: 'light' | 'dark';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

interface NotificationSettings {
  push: boolean;
  email: boolean;
  sms: boolean;
  categories: string[];
}

interface PrivacySettings {
  profileVisibility: 'public' | 'private' | 'friends';
  contactVisibility: 'public' | 'private';
  locationSharing: boolean;
}
```

### Authentication Model
```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
  lastLoginAt?: Date;
}

interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
  expiresAt: Date;
}

interface TokenPayload {
  userId: string;
  username: string;
  exp: number;
  iat: number;
}
```

---

## 📱 Advertisement Models

### Ad Model
```typescript
interface Ad {
  id: string;
  title: string;
  description: string;
  price: Price;
  category: Category;
  location: Location;
  images: AdImage[];
  seller: Seller;
  status: AdStatus;
  features: AdFeature[];
  contact: ContactInfo;
  metadata: AdMetadata;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

interface Price {
  amount: number;
  currency: string;
  isNegotiable: boolean;
  originalPrice?: number;
  discountPercentage?: number;
}

interface AdImage {
  id: string;
  url: string;
  thumbnail: string;
  alt: string;
  isPrimary: boolean;
  order: number;
}

interface Seller {
  id: string;
  username: string;
  rating: number;
  reviewCount: number;
  memberSince: Date;
  verified: boolean;
  online: boolean;
  lastSeen: Date;
}

interface AdFeature {
  id: string;
  name: string;
  value: string;
  category: string;
}

interface ContactInfo {
  phone?: string;
  email?: string;
  whatsapp?: string;
  preferredContact: 'phone' | 'email' | 'whatsapp';
  responseTime?: string;
}

interface AdMetadata {
  views: number;
  favorites: number;
  shares: number;
  reports: number;
  lastViewed?: Date;
  tags: string[];
  seoKeywords: string[];
}
```

### Category Model
```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon: string;
  color: string;
  parentId?: string;
  children?: Category[];
  adCount: number;
  isActive: boolean;
  sortOrder: number;
  metadata: CategoryMetadata;
}

interface CategoryMetadata {
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords: string[];
  image?: string;
  banner?: string;
  rules?: string[];
  requirements?: string[];
}

// Predefined categories as per requirements
const STATIC_CATEGORIES: Category[] = [
  {
    id: 'cars',
    name: 'Cars',
    slug: 'cars',
    description: 'Buy and sell cars, motorcycles, and automotive parts',
    icon: 'car',
    color: '#FF6B6B',
    adCount: 1250,
    isActive: true,
    sortOrder: 1,
    metadata: {
      seoTitle: 'Cars for Sale in Lebanon',
      seoDescription: 'Find great deals on cars, motorcycles, and automotive parts',
      seoKeywords: ['cars', 'automotive', 'vehicles', 'motorcycles'],
    },
  },
  {
    id: 'apartments',
    name: 'Apartments',
    slug: 'apartments',
    description: 'Rent or buy apartments and real estate properties',
    icon: 'home',
    color: '#4ECDC4',
    adCount: 890,
    isActive: true,
    sortOrder: 2,
    metadata: {
      seoTitle: 'Apartments for Rent in Lebanon',
      seoDescription: 'Find apartments, houses, and real estate properties',
      seoKeywords: ['apartments', 'real estate', 'rent', 'buy'],
    },
  },
  {
    id: 'mobiles',
    name: 'Mobile Phones',
    slug: 'mobiles',
    description: 'Buy and sell mobile phones, tablets, and accessories',
    icon: 'phone',
    color: '#45B7D1',
    adCount: 2100,
    isActive: true,
    sortOrder: 3,
    metadata: {
      seoTitle: 'Mobile Phones for Sale in Lebanon',
      seoDescription: 'Find great deals on mobile phones, tablets, and accessories',
      seoKeywords: ['mobile phones', 'smartphones', 'tablets', 'accessories'],
    },
  },
];
```

### Location Model
```typescript
interface Location {
  id: string;
  name: string;
  type: 'city' | 'district' | 'neighborhood' | 'country';
  parentId?: string;
  children?: Location[];
  coordinates?: Coordinates;
  isActive: boolean;
  adCount: number;
}

interface Coordinates {
  latitude: number;
  longitude: number;
}

// Predefined locations for Lebanon
const STATIC_LOCATIONS: Location[] = [
  {
    id: 'beirut',
    name: 'Beirut',
    type: 'city',
    adCount: 4500,
    isActive: true,
  },
  {
    id: 'tripoli',
    name: 'Tripoli',
    type: 'city',
    adCount: 1200,
    isActive: true,
  },
  {
    id: 'saida',
    name: 'Saida',
    type: 'city',
    adCount: 800,
    isActive: true,
  },
  {
    id: 'tyre',
    name: 'Tyre',
    type: 'city',
    adCount: 600,
    isActive: true,
  },
];
```

---

## 🔍 Search and Filter Models

### Search Filters
```typescript
interface SearchFilters {
  query: string;
  category?: string;
  location?: string;
  priceRange: PriceRange;
  features: string[];
  sellerRating?: number;
  dateRange?: DateRange;
  sortBy: SortOption;
  sortOrder: 'asc' | 'desc';
}

interface PriceRange {
  min: number;
  max: number;
  currency: string;
}

interface DateRange {
  from: Date;
  to: Date;
}

type SortOption = 'relevance' | 'price' | 'date' | 'rating' | 'distance';

interface SearchResults {
  ads: Ad[];
  totalCount: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  filters: AppliedFilters;
  suggestions: SearchSuggestion[];
}

interface AppliedFilters {
  active: SearchFilters;
  available: AvailableFilters;
}

interface AvailableFilters {
  categories: Category[];
  locations: Location[];
  priceRanges: PriceRangeOption[];
  features: FeatureOption[];
}

interface SearchSuggestion {
  text: string;
  type: 'category' | 'location' | 'feature';
  relevance: number;
}
```

---

## 🎨 Theme and UI Models

### Theme Model
```typescript
interface Theme {
  id: 'light' | 'dark';
  name: string;
  colors: ColorScheme;
  typography: TypographyScheme;
  spacing: SpacingScheme;
  borderRadius: BorderRadiusScheme;
  shadows: ShadowScheme;
}

interface ColorScheme {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  warning: string;
  success: string;
  info: string;
}

interface TypographyScheme {
  fontFamily: FontFamily;
  fontSize: FontSize;
  fontWeight: FontWeight;
  lineHeight: LineHeight;
}

interface FontFamily {
  regular: string;
  medium: string;
  bold: string;
  mono: string;
}

interface FontSize {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

interface SpacingScheme {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

interface BorderRadiusScheme {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  round: number;
}

interface ShadowScheme {
  small: Shadow;
  medium: Shadow;
  large: Shadow;
}

interface Shadow {
  shadowColor: string;
  shadowOffset: ShadowOffset;
  shadowOpacity: number;
  shadowRadius: number;
  elevation?: number;
}
```

---

## 🌐 Internationalization Models

### Language Model
```typescript
interface Language {
  code: 'en' | 'ar';
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  flag: string;
  isActive: boolean;
  isDefault: boolean;
  translations: TranslationSet;
}

interface TranslationSet {
  common: CommonTranslations;
  navigation: NavigationTranslations;
  auth: AuthTranslations;
  home: HomeTranslations;
  search: SearchTranslations;
  categories: CategoryTranslations;
  ads: AdTranslations;
  settings: SettingsTranslations;
}

interface CommonTranslations {
  loading: string;
  error: string;
  retry: string;
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  search: string;
  filter: string;
  sort: string;
}

interface NavigationTranslations {
  home: string;
  search: string;
  settings: string;
  adDetails: string;
  categories: string;
}
```

---

## 📊 State Management Models

### Redux State Models
```typescript
interface RootState {
  auth: AuthState;
  language: LanguageState;
  theme: ThemeState;
  ads: AdsState;
  search: SearchState;
  categories: CategoriesState;
  ui: UIState;
}

interface AdsState {
  items: Record<string, Ad>;
  featured: string[];
  recent: string[];
  favorites: string[];
  isLoading: boolean;
  error: string | null;
  pagination: PaginationState;
}

interface SearchState {
  query: string;
  filters: SearchFilters;
  results: SearchResults;
  suggestions: SearchSuggestion[];
  isLoading: boolean;
  error: string | null;
  history: SearchHistoryItem[];
}

interface CategoriesState {
  items: Record<string, Category>;
  featured: string[];
  isLoading: boolean;
  error: string | null;
}

interface UIState {
  isLoading: boolean;
  error: string | null;
  modal: ModalState;
  toast: ToastState;
  navigation: NavigationState;
}

interface PaginationState {
  page: number;
  pageSize: number;
  totalCount: number;
  hasMore: boolean;
  isLoading: boolean;
}

interface ModalState {
  isVisible: boolean;
  type: ModalType;
  data: any;
}

interface ToastState {
  message: string;
  type: ToastType;
  isVisible: boolean;
  duration: number;
}

interface NavigationState {
  currentRoute: string;
  previousRoute?: string;
  params: Record<string, any>;
}
```

---

## 🔧 Utility Models

### API Response Models
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  timestamp: Date;
  requestId: string;
}

interface ApiError {
  code: string;
  message: string;
  details?: any;
  field?: string;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationInfo;
}

interface PaginationInfo {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}
```

### Form Models
```typescript
interface FormField<T = any> {
  name: string;
  value: T;
  error?: string;
  isValid: boolean;
  isRequired: boolean;
  validationRules: ValidationRule[];
}

interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value: any;
  message: string;
}

interface FormState<T = Record<string, any>> {
  fields: Record<keyof T, FormField<any>>;
  isValid: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
  errors: Record<string, string>;
}
```

---

## 🧪 Test Data Models

### Mock Data Models
```typescript
// Sample ads data as per requirements
const STATIC_ADS: Ad[] = [
  {
    id: 'ad-001',
    title: 'iPhone 13 Pro - Excellent Condition',
    description: 'iPhone 13 Pro 128GB in excellent condition. No scratches, perfect battery health. Comes with original box and charger.',
    price: {
      amount: 1200,
      currency: 'USD',
      isNegotiable: true,
    },
    category: STATIC_CATEGORIES[2], // Mobile Phones
    location: STATIC_LOCATIONS[0], // Beirut
    images: [
      {
        id: 'img-001',
        url: 'https://example.com/iphone13-1.jpg',
        thumbnail: 'https://example.com/iphone13-1-thumb.jpg',
        alt: 'iPhone 13 Pro Front View',
        isPrimary: true,
        order: 1,
      },
    ],
    seller: {
      id: 'user-001',
      username: 'tech_seller',
      rating: 4.8,
      reviewCount: 45,
      memberSince: new Date('2022-01-15'),
      verified: true,
      online: true,
      lastSeen: new Date(),
    },
    status: 'active',
    features: [
      { id: 'f-001', name: 'Storage', value: '128GB', category: 'specs' },
      { id: 'f-002', name: 'Color', value: 'Sierra Blue', category: 'appearance' },
    ],
    contact: {
      phone: '+961-70-123-456',
      preferredContact: 'phone',
      responseTime: 'Usually responds within 1 hour',
    },
    metadata: {
      views: 156,
      favorites: 23,
      shares: 5,
      reports: 0,
      tags: ['iPhone', 'smartphone', 'Apple', 'excellent condition'],
      seoKeywords: ['iPhone 13 Pro', 'smartphone', 'Beirut', 'excellent condition'],
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'ad-002',
    title: '2019 Toyota Camry - Low Mileage',
    description: '2019 Toyota Camry XSE with only 45,000 km. One owner, full service history, excellent condition.',
    price: {
      amount: 25000,
      currency: 'USD',
      isNegotiable: false,
    },
    category: STATIC_CATEGORIES[0], // Cars
    location: STATIC_LOCATIONS[1], // Tripoli
    images: [
      {
        id: 'img-002',
        url: 'https://example.com/camry-1.jpg',
        thumbnail: 'https://example.com/camry-1-thumb.jpg',
        alt: 'Toyota Camry Front View',
        isPrimary: true,
        order: 1,
      },
    ],
    seller: {
      id: 'user-002',
      username: 'car_expert',
      rating: 4.9,
      reviewCount: 67,
      memberSince: new Date('2021-06-20'),
      verified: true,
      online: false,
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    status: 'active',
    features: [
      { id: 'f-003', name: 'Year', value: '2019', category: 'specs' },
      { id: 'f-004', name: 'Mileage', value: '45,000 km', category: 'specs' },
      { id: 'f-005', name: 'Transmission', value: 'Automatic', category: 'specs' },
    ],
    contact: {
      phone: '+961-71-987-654',
      preferredContact: 'phone',
      responseTime: 'Usually responds within 2 hours',
    },
    metadata: {
      views: 89,
      favorites: 12,
      shares: 3,
      reports: 0,
      tags: ['Toyota', 'Camry', 'sedan', 'low mileage', 'one owner'],
      seoKeywords: ['Toyota Camry 2019', 'low mileage', 'Tripoli', 'excellent condition'],
    },
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
  },
  {
    id: 'ad-003',
    title: 'Modern 2-Bedroom Apartment in Beirut',
    description: 'Beautiful 2-bedroom apartment in prime Beirut location. Recently renovated, modern appliances, parking included.',
    price: {
      amount: 1800,
      currency: 'USD',
      isNegotiable: true,
    },
    category: STATIC_CATEGORIES[1], // Apartments
    location: STATIC_LOCATIONS[0], // Beirut
    images: [
      {
        id: 'img-003',
        url: 'https://example.com/apartment-1.jpg',
        thumbnail: 'https://example.com/apartment-1-thumb.jpg',
        alt: 'Apartment Living Room',
        isPrimary: true,
        order: 1,
      },
    ],
    seller: {
      id: 'user-003',
      username: 'real_estate_pro',
      rating: 4.7,
      reviewCount: 89,
      memberSince: new Date('2020-03-10'),
      verified: true,
      online: true,
      lastSeen: new Date(),
    },
    status: 'active',
    features: [
      { id: 'f-006', name: 'Bedrooms', value: '2', category: 'specs' },
      { id: 'f-007', name: 'Bathrooms', value: '2', category: 'specs' },
      { id: 'f-008', name: 'Parking', value: 'Included', category: 'amenities' },
    ],
    contact: {
      phone: '+961-76-555-123',
      email: 'info@realestate.com',
      preferredContact: 'phone',
      responseTime: 'Usually responds within 30 minutes',
    },
    metadata: {
      views: 234,
      favorites: 45,
      shares: 12,
      reports: 0,
      tags: ['apartment', '2-bedroom', 'Beirut', 'modern', 'renovated'],
      seoKeywords: ['2-bedroom apartment', 'Beirut', 'modern', 'renovated', 'parking'],
    },
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
  },
];
```

---

## 🔄 Data Flow Models

### Data Transformation Models
```typescript
interface DataTransformer<T, U> {
  transform(input: T): U;
  transformArray(input: T[]): U[];
  validate(input: T): boolean;
}

interface AdTransformer extends DataTransformer<RawAd, Ad> {
  transformPrice(rawPrice: RawPrice): Price;
  transformImages(rawImages: RawImage[]): AdImage[];
  transformSeller(rawSeller: RawSeller): Seller;
}

interface SearchTransformer extends DataTransformer<RawSearchResult, SearchResults> {
  applyFilters(results: Ad[], filters: SearchFilters): Ad[];
  sortResults(results: Ad[], sortBy: SortOption, order: 'asc' | 'desc'): Ad[];
  paginateResults(results: Ad[], page: number, pageSize: number): PaginatedResponse<Ad>;
}
```

This comprehensive data model documentation ensures type safety, consistency, and scalability across the entire application while meeting all technical assessment requirements.
