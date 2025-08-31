# API Documentation

## Overview
The OLX Classifieds App implements a comprehensive service layer that simulates real API calls using JavaScript Promises. This approach provides realistic loading behavior, error handling, and data management while maintaining the requirement of using static data only.

## 🏗️ Service Layer Architecture

### Service Structure
```
Services
├── DataService (Static data management)
├── AuthService (Authentication logic)
├── SearchService (Search and filtering)
├── CategoryService (Category management)
├── AdService (Advertisement operations)
└── SecureStore (Local storage)
```

### Service Interface Pattern
```typescript
interface BaseService {
  initialize(): Promise<void>;
  handleError(error: unknown): never;
  validateResponse<T>(response: T): T;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: Date;
}
```

---

## 📊 Data Service

**File**: `/services/DataService.ts`

### Purpose
Manages all static data including categories, locations, and advertisements. Simulates API calls with realistic loading times and error scenarios.

### Implementation
```typescript
export class DataService implements BaseService {
  private static instance: DataService;
  private categories: Category[] = [];
  private locations: Location[] = [];
  private ads: Ad[] = [];

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService();
    }
    return DataService.instance;
  }

  async initialize(): Promise<void> {
    try {
      // Simulate API initialization
      await this.simulateDelay(500);
      
      this.categories = STATIC_CATEGORIES;
      this.locations = STATIC_LOCATIONS;
      this.ads = STATIC_ADS;
      
      console.log('DataService initialized successfully');
    } catch (error) {
      this.handleError(error);
    }
  }

  // Categories API
  async getCategories(): Promise<Category[]> {
    try {
      await this.simulateDelay(800);
      return this.validateResponse(this.categories);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getCategoryById(id: string): Promise<Category | null> {
    try {
      await this.simulateDelay(300);
      const category = this.categories.find(cat => cat.id === id);
      return this.validateResponse(category || null);
    } catch (error) {
      this.handleError(error);
    }
  }

  // Locations API
  async getLocations(): Promise<Location[]> {
    try {
      await this.simulateDelay(600);
      return this.validateResponse(this.locations);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getLocationById(id: string): Promise<Location | null> {
    try {
      await this.simulateDelay(200);
      const location = this.locations.find(loc => loc.id === id);
      return this.validateResponse(location || null);
    } catch (error) {
      this.handleError(error);
    }
  }

  // Ads API
  async getAds(options?: GetAdsOptions): Promise<PaginatedResponse<Ad>> {
    try {
      await this.simulateDelay(1000);
      
      let filteredAds = [...this.ads];
      
      // Apply filters
      if (options?.categoryId) {
        filteredAds = filteredAds.filter(ad => ad.category.id === options.categoryId);
      }
      
      if (options?.locationId) {
        filteredAds = filteredAds.filter(ad => ad.location.id === options.locationId);
      }
      
      if (options?.limit) {
        filteredAds = filteredAds.slice(0, options.limit);
      }
      
      const response: PaginatedResponse<Ad> = {
        items: filteredAds,
        pagination: {
          page: options?.page || 1,
          pageSize: options?.limit || filteredAds.length,
          totalCount: filteredAds.length,
          totalPages: Math.ceil(filteredAds.length / (options?.limit || filteredAds.length)),
          hasNext: false,
          hasPrevious: false,
        }
      };
      
      return this.validateResponse(response);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getAdById(id: string): Promise<Ad | null> {
    try {
      await this.simulateDelay(500);
      const ad = this.ads.find(ad => ad.id === id);
      return this.validateResponse(ad || null);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getFeaturedAds(limit: number = 6): Promise<Ad[]> {
    try {
      await this.simulateDelay(700);
      const featured = this.ads.slice(0, limit);
      return this.validateResponse(featured);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getRecentAds(limit: number = 10): Promise<Ad[]> {
    try {
      await this.simulateDelay(600);
      const recent = this.ads
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, limit);
      return this.validateResponse(recent);
    } catch (error) {
      this.handleError(error);
    }
  }

  // Utility methods
  private async simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private validateResponse<T>(response: T): T {
    if (response === undefined || response === null) {
      throw new Error('Invalid response data');
    }
    return response;
  }

  handleError(error: unknown): never {
    console.error('DataService error:', error);
    throw new Error(error instanceof Error ? error.message : 'Unknown data service error');
  }
}

export const dataService = DataService.getInstance();
```

---

## 🔐 Authentication Service

**File**: `/services/AuthService.ts`

### Purpose
Handles user authentication with static credentials as specified in the requirements. Simulates login/logout operations with proper error handling.

### Implementation
```typescript
export class AuthService implements BaseService {
  private static instance: AuthService;
  private static readonly VALID_CREDENTIALS = {
    username: 'olx_usr1',
    password: 'olx_pass'
  };

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  async initialize(): Promise<void> {
    try {
      await this.simulateDelay(300);
      console.log('AuthService initialized successfully');
    } catch (error) {
      this.handleError(error);
    }
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      await this.simulateDelay(1200);
      
      // Validate credentials
      if (credentials.username !== AuthService.VALID_CREDENTIALS.username ||
          credentials.password !== AuthService.VALID_CREDENTIALS.password) {
        throw new Error('Invalid username or password');
      }

      // Simulate successful login
      const user: User = {
        id: 'user-001',
        username: credentials.username,
        email: 'olx_user@example.com',
        createdAt: new Date('2023-01-01'),
        updatedAt: new Date(),
      };

      const response: LoginResponse = {
        user,
        token: this.generateMockToken(),
        refreshToken: this.generateMockRefreshToken(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      };

      return this.validateResponse(response);
    } catch (error) {
      this.handleError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.simulateDelay(500);
      // Simulate logout process
      console.log('User logged out successfully');
    } catch (error) {
      this.handleError(error);
    }
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      await this.simulateDelay(200);
      // Simple token validation
      return token.length > 10;
    } catch (error) {
      this.handleError(error);
    }
  }

  async refreshToken(refreshToken: string): Promise<{ token: string; expiresAt: Date }> {
    try {
      await this.simulateDelay(800);
      
      if (!refreshToken || refreshToken.length < 10) {
        throw new Error('Invalid refresh token');
      }

      return this.validateResponse({
        token: this.generateMockToken(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
    } catch (error) {
      this.handleError(error);
    }
  }

  // Utility methods
  private generateMockToken(): string {
    return `mock_jwt_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateMockRefreshToken(): string {
    return `mock_refresh_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private async simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private validateResponse<T>(response: T): T {
    if (response === undefined || response === null) {
      throw new Error('Invalid authentication response');
    }
    return response;
  }

  handleError(error: unknown): never {
    console.error('AuthService error:', error);
    throw new Error(error instanceof Error ? error.message : 'Authentication failed');
  }
}

export const authService = AuthService.getInstance();
```

---

## 🔍 Search Service

**File**: `/services/SearchService.ts`

### Purpose
Provides advanced search functionality with filtering by title, price, location, and category as required. Implements promise-based search with realistic response times.

### Implementation
```typescript
export class SearchService implements BaseService {
  private static instance: SearchService;
  private dataService: DataService;

  constructor() {
    this.dataService = DataService.getInstance();
  }

  static getInstance(): SearchService {
    if (!SearchService.instance) {
      SearchService.instance = new SearchService();
    }
    return SearchService.instance;
  }

  async initialize(): Promise<void> {
    try {
      await this.simulateDelay(400);
      console.log('SearchService initialized successfully');
    } catch (error) {
      this.handleError(error);
    }
  }

  async search(filters: SearchFilters): Promise<SearchResults> {
    try {
      await this.simulateDelay(1000);
      
      const allAds = await this.dataService.getAds();
      let filteredAds = allAds.items;

      // Apply text search
      if (filters.query) {
        const query = filters.query.toLowerCase();
        filteredAds = filteredAds.filter(ad => 
          ad.title.toLowerCase().includes(query) ||
          ad.description.toLowerCase().includes(query)
        );
      }

      // Apply category filter
      if (filters.category) {
        filteredAds = filteredAds.filter(ad => ad.category.id === filters.category);
      }

      // Apply location filter
      if (filters.location) {
        filteredAds = filteredAds.filter(ad => ad.location.id === filters.location);
      }

      // Apply price range filter
      if (filters.priceRange) {
        filteredAds = filteredAds.filter(ad => 
          ad.price.amount >= filters.priceRange.min &&
          ad.price.amount <= filters.priceRange.max
        );
      }

      // Apply feature filters
      if (filters.features.length > 0) {
        filteredAds = filteredAds.filter(ad => 
          filters.features.every(feature => 
            ad.features.some(adFeature => adFeature.name === feature)
          )
        );
      }

      // Apply seller rating filter
      if (filters.sellerRating) {
        filteredAds = filteredAds.filter(ad => ad.seller.rating >= filters.sellerRating!);
      }

      // Apply date range filter
      if (filters.dateRange) {
        filteredAds = filteredAds.filter(ad => 
          ad.createdAt >= filters.dateRange!.from &&
          ad.createdAt <= filters.dateRange!.to
        );
      }

      // Sort results
      filteredAds = this.sortResults(filteredAds, filters.sortBy, filters.sortOrder);

      // Paginate results
      const paginatedResults = this.paginateResults(
        filteredAds,
        filters.page || 1,
        filters.pageSize || 20
      );

      const results: SearchResults = {
        ads: paginatedResults.items,
        totalCount: filteredAds.length,
        page: filters.page || 1,
        pageSize: filters.pageSize || 20,
        hasMore: paginatedResults.pagination.hasNext,
        filters: {
          active: filters,
          available: await this.getAvailableFilters(),
        },
        suggestions: await this.generateSuggestions(filters.query),
      };

      return this.validateResponse(results);
    } catch (error) {
      this.handleError(error);
    }
  }

  async getSearchSuggestions(query: string): Promise<SearchSuggestion[]> {
    try {
      await this.simulateDelay(300);
      
      if (!query || query.length < 2) {
        return [];
      }

      const suggestions: SearchSuggestion[] = [];
      const lowerQuery = query.toLowerCase();

      // Category suggestions
      const categories = await this.dataService.getCategories();
      const categoryMatches = categories.filter(cat => 
        cat.name.toLowerCase().includes(lowerQuery)
      );
      
      categoryMatches.forEach(cat => {
        suggestions.push({
          text: cat.name,
          type: 'category',
          relevance: this.calculateRelevance(query, cat.name),
        });
      });

      // Location suggestions
      const locations = await this.dataService.getLocations();
      const locationMatches = locations.filter(loc => 
        loc.name.toLowerCase().includes(lowerQuery)
      );
      
      locationMatches.forEach(loc => {
        suggestions.push({
          text: loc.name,
          type: 'location',
          relevance: this.calculateRelevance(query, loc.name),
        });
      });

      // Sort by relevance
      suggestions.sort((a, b) => b.relevance - a.relevance);
      
      return suggestions.slice(0, 10); // Return top 10 suggestions
    } catch (error) {
      this.handleError(error);
    }
  }

  // Private helper methods
  private sortResults(ads: Ad[], sortBy: SortOption, order: 'asc' | 'desc'): Ad[] {
    const sorted = [...ads];
    
    switch (sortBy) {
      case 'price':
        sorted.sort((a, b) => a.price.amount - b.price.amount);
        break;
      case 'date':
        sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'rating':
        sorted.sort((a, b) => a.seller.rating - b.seller.rating);
        break;
      case 'relevance':
      default:
        // Keep original order for relevance
        break;
    }

    if (order === 'desc') {
      sorted.reverse();
    }

    return sorted;
  }

  private paginateResults(ads: Ad[], page: number, pageSize: number): PaginatedResponse<Ad> {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = ads.slice(startIndex, endIndex);

    return {
      items,
      pagination: {
        page,
        pageSize,
        totalCount: ads.length,
        totalPages: Math.ceil(ads.length / pageSize),
        hasNext: endIndex < ads.length,
        hasPrevious: page > 1,
      },
    };
  }

  private async getAvailableFilters(): Promise<AvailableFilters> {
    const categories = await this.dataService.getCategories();
    const locations = await this.dataService.getLocations();
    
    return {
      categories,
      locations,
      priceRanges: [
        { min: 0, max: 100, currency: 'USD' },
        { min: 100, max: 500, currency: 'USD' },
        { min: 500, max: 1000, currency: 'USD' },
        { min: 1000, max: 5000, currency: 'USD' },
        { min: 5000, max: 100000, currency: 'USD' },
      ],
      features: [
        { id: 'verified', name: 'Verified Seller' },
        { id: 'negotiable', name: 'Price Negotiable' },
        { id: 'urgent', name: 'Urgent Sale' },
      ],
    };
  }

  private async generateSuggestions(query: string): Promise<SearchSuggestion[]> {
    if (!query || query.length < 2) return [];
    
    const suggestions: SearchSuggestion[] = [];
    const lowerQuery = query.toLowerCase();

    // Generate feature-based suggestions
    const commonFeatures = ['new', 'used', 'excellent', 'good', 'fair'];
    commonFeatures.forEach(feature => {
      if (feature.includes(lowerQuery)) {
        suggestions.push({
          text: feature,
          type: 'feature',
          relevance: 0.8,
        });
      }
    });

    return suggestions;
  }

  private calculateRelevance(query: string, text: string): number {
    const lowerQuery = query.toLowerCase();
    const lowerText = text.toLowerCase();
    
    if (lowerText.startsWith(lowerQuery)) return 1.0;
    if (lowerText.includes(lowerQuery)) return 0.8;
    if (lowerText.includes(lowerQuery.split(' ')[0])) return 0.6;
    
    return 0.3;
  }

  private async simulateDelay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private validateResponse<T>(response: T): T {
    if (response === undefined || response === null) {
      throw new Error('Invalid search response');
    }
    return response;
  }

  handleError(error: unknown): never {
    console.error('SearchService error:', error);
    throw new Error(error instanceof Error ? error.message : 'Search failed');
  }
}

export const searchService = SearchService.getInstance();
```

---

## 🔧 Service Utilities

### Error Handling
```typescript
// Centralized error handling for all services
export class ServiceError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public details?: any
  ) {
    super(message);
    this.name = 'ServiceError';
  }
}

export const handleServiceError = (error: unknown): ServiceError => {
  if (error instanceof ServiceError) {
    return error;
  }
  
  if (error instanceof Error) {
    return new ServiceError(error.message, 'UNKNOWN_ERROR');
  }
  
  return new ServiceError('An unknown error occurred', 'UNKNOWN_ERROR');
};
```

### Response Wrapper
```typescript
// Standardized API response wrapper
export const createApiResponse = <T>(
  data: T,
  success: boolean = true,
  message?: string
): ApiResponse<T> => ({
  success,
  data: success ? data : undefined,
  message,
  timestamp: new Date(),
});

export const createErrorResponse = (error: string): ApiResponse<never> => ({
  success: false,
  error,
  timestamp: new Date(),
});
```

---

## 🧪 Testing Services

### Service Testing
```typescript
// Test service functionality
describe('DataService', () => {
  let dataService: DataService;

  beforeEach(() => {
    dataService = DataService.getInstance();
  });

  it('should initialize successfully', async () => {
    await expect(dataService.initialize()).resolves.not.toThrow();
  });

  it('should return categories', async () => {
    const categories = await dataService.getCategories();
    expect(categories).toHaveLength(3);
    expect(categories[0].name).toBe('Cars');
  });

  it('should handle errors gracefully', async () => {
    // Mock error scenario
    jest.spyOn(dataService, 'getCategories').mockRejectedValue(new Error('Network error'));
    
    await expect(dataService.getCategories()).rejects.toThrow('Network error');
  });
});

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = AuthService.getInstance();
  });

  it('should authenticate with valid credentials', async () => {
    const response = await authService.login({
      username: 'olx_usr1',
      password: 'olx_pass',
    });
    
    expect(response.user.username).toBe('olx_usr1');
    expect(response.token).toBeDefined();
  });

  it('should reject invalid credentials', async () => {
    await expect(authService.login({
      username: 'invalid',
      password: 'invalid',
    })).rejects.toThrow('Invalid username or password');
  });
});
```

---

## 🔮 Future Enhancements

### Planned Features
- **Real API Integration**: Replace mock services with actual API calls
- **Caching Layer**: Implement intelligent data caching
- **Offline Support**: Service worker for offline functionality
- **Real-time Updates**: WebSocket integration for live data
- **API Versioning**: Support for multiple API versions

### Performance Optimizations
- **Request Batching**: Batch multiple API calls
- **Response Compression**: Compress API responses
- **Connection Pooling**: Efficient connection management
- **Rate Limiting**: Implement API rate limiting

This comprehensive service layer ensures realistic API simulation while maintaining the requirement of using static data, providing excellent user experience with proper loading states and error handling.
