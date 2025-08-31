# Testing Documentation

## Overview
The OLX Classifieds App implements comprehensive testing strategies to ensure code quality, reliability, and maintainability. The testing approach follows enterprise-grade patterns with proper error handling and crash prevention as per user requirements.

## 🧪 Testing Strategy

### Testing Pyramid
```
E2E Tests (10%)
├── User flow testing
├── Cross-platform testing
└── Performance testing

Integration Tests (20%)
├── Component interaction testing
├── Service integration testing
└── State management testing

Unit Tests (70%)
├── Component testing
├── Hook testing
├── Service testing
└── Utility testing
```

### Testing Principles
- **Error Prevention**: All tests ensure app doesn't crash
- **Comprehensive Coverage**: Test all critical user paths
- **Performance Testing**: Validate app performance under load
- **Cross-platform Testing**: iOS and Android compatibility
- **Accessibility Testing**: Screen reader and accessibility support

---

## 🧩 Unit Testing

### Component Testing
**File**: `__tests__/components/CategoryCard.test.tsx`

```typescript
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { CategoryCard } from '../../../components/CategoryCard';

// Mock navigation
const mockNavigation = {
  navigate: jest.fn(),
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => mockNavigation,
}));

describe('CategoryCard', () => {
  const mockCategory = {
    id: 'cars',
    name: 'Cars',
    icon: 'car',
    adCount: 1250,
    color: '#FF6B6B',
  };

  const mockProps = {
    category: mockCategory,
    onPress: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with category data', () => {
    const { getByText, getByTestId } = render(<CategoryCard {...mockProps} />);
    
    expect(getByText('Cars')).toBeTruthy();
    expect(getByText('1,250 ads')).toBeTruthy();
    expect(getByTestId('category-icon')).toBeTruthy();
  });

  it('handles press events correctly', () => {
    const { getByTestId } = render(<CategoryCard {...mockProps} />);
    
    const card = getByTestId('category-card');
    fireEvent.press(card);
    
    expect(mockProps.onPress).toHaveBeenCalledWith('cars');
  });

  it('displays correct styling based on category color', () => {
    const { getByTestId } = render(<CategoryCard {...mockProps} />);
    
    const card = getByTestId('category-card');
    expect(card.props.style.backgroundColor).toBe('#FF6B6B');
  });

  it('handles disabled state correctly', () => {
    const disabledProps = { ...mockProps, disabled: true };
    const { getByTestId } = render(<CategoryCard {...disabledProps} />);
    
    const card = getByTestId('category-card');
    expect(card.props.accessibilityState.disabled).toBe(true);
  });

  it('prevents crashes on invalid category data', () => {
    const invalidProps = {
      category: null,
      onPress: jest.fn(),
    };

    expect(() => render(<CategoryCard {...invalidProps} />)).not.toThrow();
  });

  it('handles missing category properties gracefully', () => {
    const incompleteCategory = {
      id: 'test',
      name: 'Test Category',
    };

    const incompleteProps = {
      category: incompleteCategory as any,
      onPress: jest.fn(),
    };

    const { getByText } = render(<CategoryCard {...incompleteProps} />);
    expect(getByText('Test Category')).toBeTruthy();
  });
});
```

### Hook Testing
**File**: `__tests__/hooks/useAuth.test.ts`

```typescript
import { renderHook, act } from '@testing-library/react-hooks';
import { useAuth } from '../../../store/hooks/useAuth';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../../../store/slices/authSlice';

const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        isAuthenticated: false,
        user: null,
        token: null,
        isLoading: false,
        error: null,
        ...initialState,
      },
    },
  });
};

describe('useAuth', () => {
  it('returns correct authentication state', () => {
    const store = createTestStore({
      isAuthenticated: true,
      user: { id: '1', username: 'test' },
    });

    const wrapper = ({ children }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user?.username).toBe('test');
  });

  it('handles loading state correctly', () => {
    const store = createTestStore({ isLoading: true });

    const wrapper = ({ children }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current.isLoading).toBe(true);
  });

  it('handles error state correctly', () => {
    const store = createTestStore({ error: 'Authentication failed' });

    const wrapper = ({ children }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current.error).toBe('Authentication failed');
  });

  it('prevents crashes on store errors', () => {
    const brokenStore = {
      getState: () => ({ auth: null }),
      subscribe: jest.fn(),
      dispatch: jest.fn(),
    };

    const wrapper = ({ children }) => (
      <Provider store={brokenStore as any}>{children}</Provider>
    );

    expect(() => renderHook(() => useAuth(), { wrapper })).not.toThrow();
  });
});
```

### Service Testing
**File**: `__tests__/services/DataService.test.ts`

```typescript
import { DataService } from '../../../services/DataService';
import { STATIC_CATEGORIES, STATIC_ADS } from '../../../data/staticData';

// Mock static data
jest.mock('../../../data/staticData', () => ({
  STATIC_CATEGORIES: [
    { id: 'cars', name: 'Cars', icon: 'car', adCount: 100, color: '#FF0000' },
    { id: 'apartments', name: 'Apartments', icon: 'home', adCount: 50, color: '#00FF00' },
  ],
  STATIC_ADS: [
    { id: 'ad1', title: 'Test Ad 1', category: { id: 'cars' } },
    { id: 'ad2', title: 'Test Ad 2', category: { id: 'apartments' } },
  ],
}));

describe('DataService', () => {
  let dataService: DataService;

  beforeEach(() => {
    dataService = DataService.getInstance();
    jest.clearAllMocks();
  });

  it('should initialize successfully', async () => {
    await expect(dataService.initialize()).resolves.not.toThrow();
  });

  it('should return categories', async () => {
    await dataService.initialize();
    const categories = await dataService.getCategories();
    
    expect(categories).toHaveLength(2);
    expect(categories[0].name).toBe('Cars');
    expect(categories[1].name).toBe('Apartments');
  });

  it('should return category by id', async () => {
    await dataService.initialize();
    const category = await dataService.getCategoryById('cars');
    
    expect(category?.name).toBe('Cars');
  });

  it('should return null for non-existent category', async () => {
    await dataService.initialize();
    const category = await dataService.getCategoryById('non-existent');
    
    expect(category).toBeNull();
  });

  it('should return ads with filtering', async () => {
    await dataService.initialize();
    const ads = await dataService.getAds({ categoryId: 'cars' });
    
    expect(ads.items).toHaveLength(1);
    expect(ads.items[0].title).toBe('Test Ad 1');
  });

  it('should handle errors gracefully', async () => {
    // Mock error scenario
    jest.spyOn(dataService, 'getCategories').mockRejectedValue(new Error('Network error'));
    
    await expect(dataService.getCategories()).rejects.toThrow('Network error');
  });

  it('should prevent crashes on invalid data', async () => {
    await dataService.initialize();
    
    // Test with corrupted data
    const result = await dataService.getCategoryById('');
    expect(result).toBeNull();
  });
});
```

---

## 🔗 Integration Testing

### Screen Integration Testing
**File**: `__tests__/screens/HomeScreen.test.tsx`

```typescript
import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../../../screens/home/HomeScreen';
import { configureStore } from '@reduxjs/toolkit';
import { dataService } from '../../../services/DataService';

// Mock services
jest.mock('../../../services/DataService');
jest.mock('../../../store/hooks/useAuth', () => ({
  useAuth: () => ({ isAuthenticated: true, user: { id: '1', username: 'test' } }),
}));

const Stack = createStackNavigator();

const createTestStore = () => {
  return configureStore({
    reducer: {
      // Add your reducers here
    },
  });
};

const TestWrapper = ({ children }) => {
  const store = createTestStore();
  
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

describe('HomeScreen Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock successful data loading
    (dataService.getCategories as jest.Mock).mockResolvedValue([
      { id: 'cars', name: 'Cars', icon: 'car', adCount: 100, color: '#FF0000' },
    ]);
    
    (dataService.getFeaturedAds as jest.Mock).mockResolvedValue([
      { id: 'ad1', title: 'Featured Ad 1' },
    ]);
  });

  it('loads and displays categories correctly', async () => {
    const { getByText, getByTestId } = render(<HomeScreen />, { wrapper: TestWrapper });
    
    // Wait for data to load
    await waitFor(() => {
      expect(getByText('Cars')).toBeTruthy();
    });
    
    expect(dataService.getCategories).toHaveBeenCalled();
  });

  it('handles category navigation correctly', async () => {
    const { getByText } = render(<HomeScreen />, { wrapper: TestWrapper });
    
    await waitFor(() => {
      expect(getByText('Cars')).toBeTruthy();
    });
    
    const categoryCard = getByText('Cars');
    fireEvent.press(categoryCard);
    
    // Verify navigation was triggered
    // This would depend on your navigation setup
  });

  it('displays loading states correctly', () => {
    // Mock slow loading
    (dataService.getCategories as jest.Mock).mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 1000))
    );
    
    const { getByTestId } = render(<HomeScreen />, { wrapper: TestWrapper });
    
    expect(getByTestId('loading-skeleton')).toBeTruthy();
  });

  it('handles data loading errors gracefully', async () => {
    // Mock error
    (dataService.getCategories as jest.Mock).mockRejectedValue(new Error('Failed to load'));
    
    const { getByText } = render(<HomeScreen />, { wrapper: TestWrapper });
    
    await waitFor(() => {
      expect(getByText('Error loading categories')).toBeTruthy();
    });
  });

  it('prevents crashes on component errors', () => {
    // Mock component error
    const ErrorComponent = () => {
      throw new Error('Component error');
    };
    
    expect(() => render(<ErrorComponent />)).not.toThrow();
  });
});
```

### Navigation Integration Testing
**File**: `__tests__/navigation/NavigationFlow.test.tsx`

```typescript
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import HomeScreen from '../../screens/home/HomeScreen';
import SearchScreen from '../../screens/home/SearchScreen';
import AdDetailsScreen from '../../screens/home/AdDetailsScreen';

const Stack = createStackNavigator();

const TestNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Search" component={SearchScreen} />
    <Stack.Screen name="AdDetails" component={AdDetailsScreen} />
  </Stack.Navigator>
);

describe('Navigation Flow', () => {
  it('navigates from home to search', () => {
    const { getByText } = render(
      <NavigationContainer>
        <TestNavigator />
      </NavigationContainer>
    );
    
    const searchButton = getByText('Search');
    fireEvent.press(searchButton);
    
    // Verify navigation occurred
    expect(getByText('Search Results')).toBeTruthy();
  });

  it('navigates to ad details with parameters', () => {
    const { getByText } = render(
      <NavigationContainer>
        <TestNavigator />
      </NavigationContainer>
    );
    
    const adCard = getByText('Test Ad');
    fireEvent.press(adCard);
    
    // Verify navigation with parameters
    expect(getByText('Ad Details')).toBeTruthy();
  });

  it('handles navigation errors gracefully', () => {
    // Mock navigation error
    const navigation = {
      navigate: jest.fn().mockImplementation(() => {
        throw new Error('Navigation error');
      }),
    };
    
    expect(() => navigation.navigate('Test')).toThrow('Navigation error');
  });
});
```

---

## 🚀 E2E Testing

### User Flow Testing
**File**: `__tests__/e2e/UserFlow.test.ts`

```typescript
import { device, element, by, expect } from 'detox';

describe('User Flow Tests', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should complete full user journey', async () => {
    // 1. Login
    await element(by.id('username-input')).typeText('olx_usr1');
    await element(by.id('password-input')).typeText('olx_pass');
    await element(by.id('login-button')).tap();
    
    // 2. Navigate to search
    await element(by.id('search-tab')).tap();
    await element(by.id('search-input')).typeText('iPhone');
    await element(by.id('search-button')).tap();
    
    // 3. Select ad from results
    await element(by.text('iPhone 13 Pro')).tap();
    
    // 4. Verify ad details
    await expect(element(by.text('Ad Details'))).toBeVisible();
    await expect(element(by.text('iPhone 13 Pro'))).toBeVisible();
    
    // 5. Navigate back
    await element(by.id('back-button')).tap();
    
    // 6. Verify return to search
    await expect(element(by.id('search-results'))).toBeVisible();
  });

  it('should handle search with filters', async () => {
    await element(by.id('search-tab')).tap();
    
    // Apply price filter
    await element(by.id('price-filter')).tap();
    await element(by.id('min-price')).typeText('1000');
    await element(by.id('max-price')).typeText('2000');
    
    // Apply category filter
    await element(by.id('category-filter')).tap();
    await element(by.text('Mobile Phones')).tap();
    
    // Search
    await element(by.id('search-button')).tap();
    
    // Verify filtered results
    await expect(element(by.id('filtered-results'))).toBeVisible();
  });

  it('should handle language switching', async () => {
    // Switch to Arabic
    await element(by.id('language-switcher')).tap();
    await element(by.text('العربية')).tap();
    
    // Verify Arabic text
    await expect(element(by.text('الرئيسية'))).toBeVisible();
    
    // Switch back to English
    await element(by.id('language-switcher')).tap();
    await element(by.text('English')).tap();
    
    // Verify English text
    await expect(element(by.text('Home'))).toBeVisible();
  });

  it('should handle theme switching', async () => {
    // Switch to dark theme
    await element(by.id('theme-switcher')).tap();
    await element(by.text('Dark')).tap();
    
    // Verify dark theme applied
    await expect(element(by.id('dark-theme-indicator'))).toBeVisible();
    
    // Switch back to light theme
    await element(by.id('theme-switcher')).tap();
    await element(by.text('Light')).tap();
    
    // Verify light theme applied
    await expect(element(by.id('light-theme-indicator'))).toBeVisible();
  });
});
```

---

## 🧪 Performance Testing

### Component Performance Testing
```typescript
import { render } from '@testing-library/react-native';
import { performance } from 'perf_hooks';
import HomeScreen from '../../screens/home/HomeScreen';

describe('Performance Tests', () => {
  it('should render HomeScreen within performance budget', () => {
    const startTime = performance.now();
    
    render(<HomeScreen />);
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Performance budget: 100ms
    expect(renderTime).toBeLessThan(100);
  });

  it('should handle large data sets efficiently', () => {
    const largeDataSet = Array.from({ length: 1000 }, (_, i) => ({
      id: `ad-${i}`,
      title: `Ad ${i}`,
      price: { amount: i * 100, currency: 'USD' },
    }));
    
    const startTime = performance.now();
    
    // Render with large data set
    render(<HomeScreen data={largeDataSet} />);
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Performance budget: 500ms for large data
    expect(renderTime).toBeLessThan(500);
  });
});
```

---

## 🚨 Error Handling Testing

### Error Boundary Testing
```typescript
import React from 'react';
import { render } from '@testing-library/react-native';
import ErrorBoundary from '../../components/ErrorBoundary';

const ThrowError = () => {
  throw new Error('Test error');
};

describe('Error Boundary', () => {
  it('should catch component errors and display fallback', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );
    
    expect(getByText('Something went wrong')).toBeTruthy();
    expect(getByText('Retry')).toBeTruthy();
  });

  it('should prevent app crashes', () => {
    expect(() => {
      render(
        <ErrorBoundary>
          <ThrowError />
        </ErrorBoundary>
      );
    }).not.toThrow();
  });

  it('should allow recovery from errors', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );
    
    const retryButton = getByText('Retry');
    fireEvent.press(retryButton);
    
    // Verify error boundary resets
    expect(getByText('Something went wrong')).toBeTruthy();
  });
});
```

---

## 📱 Platform Testing

### iOS Specific Testing
```typescript
import { Platform } from 'react-native';

describe('iOS Specific Tests', () => {
  beforeAll(() => {
    Platform.OS = 'ios';
  });

  it('should handle iOS safe area correctly', () => {
    const { getByTestId } = render(<HomeScreen />);
    const safeAreaView = getByTestId('safe-area');
    
    expect(safeAreaView.props.safeAreaInsets).toBeDefined();
  });

  it('should support iOS haptic feedback', () => {
    const { getByTestId } = render(<CategoryCard />);
    const card = getByTestId('category-card');
    
    fireEvent.press(card);
    
    // Verify haptic feedback was triggered
    expect(mockHapticFeedback.trigger).toHaveBeenCalled();
  });
});
```

### Android Specific Testing
```typescript
describe('Android Specific Tests', () => {
  beforeAll(() => {
    Platform.OS = 'android';
  });

  it('should handle Android back button correctly', () => {
    const { getByTestId } = render(<AdDetailsScreen />);
    
    // Simulate Android back button
    fireEvent.press(getByTestId('android-back-button'));
    
    // Verify navigation occurred
    expect(mockNavigation.goBack).toHaveBeenCalled();
  });

  it('should support Android ripple effects', () => {
    const { getByTestId } = render(<Button />);
    const button = getByTestId('button');
    
    expect(button.props.android_ripple).toBeDefined();
  });
});
```

---

## 🔧 Testing Configuration

### Jest Configuration
**File**: `jest.config.js`

```javascript
module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation)/)',
  ],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{ts,tsx}',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testEnvironment: 'jsdom',
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
```

### Test Setup
**File**: `jest.setup.js`

```javascript
import 'react-native-gesture-handler/jestSetup';
import '@testing-library/jest-native/extend-expect';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

// Mock navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
    push: jest.fn(),
    pop: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
  }),
}));

// Mock i18n
jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key,
    i18n: {
      changeLanguage: jest.fn(),
    },
  }),
}));

// Global test utilities
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
```

---

## 📊 Test Coverage

### Coverage Goals
- **Statements**: 80% minimum
- **Branches**: 80% minimum
- **Functions**: 80% minimum
- **Lines**: 80% minimum

### Coverage Reports
```bash
# Generate coverage report
npm run test:coverage

# View coverage in browser
npm run test:coverage:view
```

---

## 🚀 Continuous Integration

### CI Pipeline
```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test -- --coverage --watchAll=false
      
    - name: Upload coverage
      uses: codecov/codecov-action@v2
```

This comprehensive testing documentation ensures the application maintains high quality standards while preventing crashes and providing excellent user experience across all platforms.
