# Component Documentation

## Overview
This document provides comprehensive documentation for all UI components used in the OLX Classifieds App. Each component follows consistent design patterns and implements proper error handling to prevent app crashes.

## 🧩 Component Architecture

### Component Hierarchy
```
App Components
├── Layout Components
│   ├── SectionHeader
│   └── Container
├── Data Display Components
│   ├── CategoryCard
│   ├── ProductCard
│   └── AdCard
├── Interactive Components
│   ├── SearchBar
│   ├── LanguageSwitcher
│   └── SettingsCard
├── Loading Components
│   ├── CategoryCardSkeleton
│   └── ProductCardSkeleton
└── Navigation Components
    └── TabNavigator
```

### Design Principles
- **Reusability**: Components designed for multiple use cases
- **Consistency**: Unified design language across all components
- **Accessibility**: Screen reader and accessibility support
- **Error Handling**: Graceful error handling without crashes
- **Performance**: Optimized rendering and memory usage

---

## 🎨 Layout Components

### SectionHeader
**File**: `/components/SectionHeader.tsx`

#### Purpose
Displays section titles with optional action buttons and consistent styling.

#### Props
```typescript
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  showAction?: boolean;
}
```

#### Usage
```typescript
<SectionHeader
  title="Featured Categories"
  subtitle="Browse popular categories"
  actionText="View All"
  onAction={() => navigation.navigate('Categories')}
  showAction={true}
/>
```

#### Features
- **Responsive Design**: Adapts to different screen sizes
- **Action Button**: Optional action button with callback
- **Subtitle Support**: Optional subtitle for additional context
- **Theme Integration**: Automatically adapts to current theme

#### Error Handling
```typescript
// Safe action handling
const handleAction = () => {
  try {
    onAction?.();
  } catch (error) {
    console.error('Section header action failed:', error);
    // Graceful fallback - no app crash
  }
};
```

---

## 📱 Data Display Components

### CategoryCard
**File**: `/components/CategoryCard.tsx`

#### Purpose
Displays category information in a visually appealing card format with icon and ad count.

#### Props
```typescript
interface CategoryCardProps {
  category: Category;
  onPress: (categoryId: string) => void;
  isSelected?: boolean;
  disabled?: boolean;
}
```

#### Data Interface
```typescript
interface Category {
  id: string;
  name: string;
  icon: string;
  adCount: number;
  color: string;
  description?: string;
}
```

#### Usage
```typescript
<CategoryCard
  category={{
    id: 'cars',
    name: 'Cars',
    icon: 'car',
    adCount: 1250,
    color: '#FF6B6B'
  }}
  onPress={(id) => navigation.navigate('Category', { id })}
/>
```

#### Features
- **Visual Hierarchy**: Clear information organization
- **Interactive States**: Press, selected, and disabled states
- **Icon Integration**: Vector icon support
- **Color Coding**: Category-specific color schemes
- **Ad Count Display**: Shows number of ads in category

#### Error Handling
```typescript
const handlePress = () => {
  try {
    if (!disabled && onPress) {
      onPress(category.id);
    }
  } catch (error) {
    console.error('Category card press failed:', error);
    // Fallback behavior - no crash
  }
};
```

### ProductCard
**File**: `/components/ProductCard.tsx`

#### Purpose
Displays product/advertisement information in a compact card format suitable for lists and grids.

#### Props
```typescript
interface ProductCardProps {
  product: Product;
  onPress: (productId: string) => void;
  onFavorite?: (productId: string) => void;
  isFavorite?: boolean;
  showFavorite?: boolean;
}
```

#### Data Interface
```typescript
interface Product {
  id: string;
  title: string;
  price: number;
  location: string;
  category: string;
  image: string;
  description: string;
  seller?: {
    name: string;
    rating: number;
  };
}
```

#### Usage
```typescript
<ProductCard
  product={productData}
  onPress={(id) => navigation.navigate('AdDetails', { id })}
  onFavorite={(id) => toggleFavorite(id)}
  isFavorite={favorites.includes(productData.id)}
  showFavorite={true}
/>
```

#### Features
- **Image Display**: Product image with fallback handling
- **Price Formatting**: Localized price display
- **Location Info**: Geographic location display
- **Favorite Toggle**: Optional favorite functionality
- **Responsive Layout**: Adapts to different container sizes

#### Error Handling
```typescript
// Safe image loading
const handleImageError = () => {
  setImageError(true);
};

// Safe press handling
const handlePress = () => {
  try {
    onPress(product.id);
  } catch (error) {
    console.error('Product card press failed:', error);
    // Graceful fallback
  }
};
```

---

## 🔍 Interactive Components

### SearchBar
**File**: `/components/SearchBar.tsx`

#### Purpose
Provides search functionality with real-time filtering and advanced search options.

#### Props
```typescript
interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onFilter?: () => void;
  showFilter?: boolean;
  initialValue?: string;
  disabled?: boolean;
}
```

#### Usage
```typescript
<SearchBar
  placeholder="Search ads..."
  onSearch={handleSearch}
  onFilter={openFilterModal}
  showFilter={true}
  initialValue={searchQuery}
/>
```

#### Features
- **Real-time Search**: Instant search results as user types
- **Debounced Input**: Prevents excessive search calls
- **Filter Integration**: Optional filter button
- **Keyboard Handling**: Proper keyboard behavior
- **Accessibility**: Screen reader support

#### Error Handling
```typescript
const handleSearch = (query: string) => {
  try {
    if (query.trim().length > 0) {
      onSearch(query.trim());
    }
  } catch (error) {
    console.error('Search failed:', error);
    // Show user-friendly error message
    setSearchError('Search failed. Please try again.');
  }
};
```

### LanguageSwitcher
**File**: `/components/LanguageSwitcher.tsx`

#### Purpose
Allows users to switch between Arabic and English languages with visual language indicators.

#### Props
```typescript
interface LanguageSwitcherProps {
  currentLanguage: 'en' | 'ar';
  onLanguageChange: (language: 'en' | 'ar') => void;
  disabled?: boolean;
}
```

#### Usage
```typescript
<LanguageSwitcher
  currentLanguage={currentLang}
  onLanguageChange={handleLanguageChange}
/>
```

#### Features
- **Language Toggle**: Easy switching between languages
- **Visual Indicators**: Clear language representation
- **RTL Support**: Right-to-left layout for Arabic
- **Animation**: Smooth transition animations
- **Accessibility**: Screen reader language announcements

#### Error Handling
```typescript
const handleLanguageChange = (language: 'en' | 'ar') => {
  try {
    onLanguageChange(language);
  } catch (error) {
    console.error('Language change failed:', error);
    // Revert to previous language
    setCurrentLanguage(prevLanguage);
  }
};
```

---

## ⏳ Loading Components

### CategoryCardSkeleton
**File**: `/components/CategoryCardSkeleton.tsx`

#### Purpose
Displays a loading skeleton for category cards while data is being fetched.

#### Props
```typescript
interface CategoryCardSkeletonProps {
  width?: number;
  height?: number;
  showText?: boolean;
}
```

#### Usage
```typescript
<CategoryCardSkeleton
  width={150}
  height={120}
  showText={true}
/>
```

#### Features
- **Animated Loading**: Shimmer animation effect
- **Configurable Size**: Customizable dimensions
- **Text Placeholder**: Optional text skeleton
- **Performance**: Lightweight rendering
- **Consistent Design**: Matches actual component layout

### ProductCardSkeleton
**File**: `/components/ProductCardSkeleton.tsx`

#### Purpose
Displays a loading skeleton for product cards during data loading.

#### Props
```typescript
interface ProductCardSkeletonProps {
  width?: number;
  height?: number;
  showImage?: boolean;
  showText?: boolean;
}
```

#### Usage
```typescript
<ProductCardSkeleton
  width={200}
  height={250}
  showImage={true}
  showText={true}
/>
```

#### Features
- **Image Placeholder**: Image skeleton area
- **Text Placeholders**: Multiple text line skeletons
- **Price Placeholder**: Price display skeleton
- **Responsive Design**: Adapts to container size
- **Smooth Animation**: Continuous loading animation

---

## ⚙️ Settings Components

### SettingsCard
**File**: `/components/SettingsCard.tsx`

#### Purpose
Displays settings options in an organized card format with icons and descriptions.

#### Props
```typescript
interface SettingsCardProps {
  title: string;
  description?: string;
  icon: string;
  onPress: () => void;
  showArrow?: boolean;
  disabled?: boolean;
  badge?: string | number;
}
```

#### Usage
```typescript
<SettingsCard
  title="Language"
  description="Change app language"
  icon="language"
  onPress={() => navigation.navigate('LanguageSettings')}
  showArrow={true}
/>
```

#### Features
- **Icon Display**: Visual representation of setting
- **Description Text**: Additional context information
- **Navigation Arrow**: Visual indication of action
- **Badge Support**: Optional notification badges
- **Disabled State**: Visual feedback for unavailable options

#### Error Handling
```typescript
const handlePress = () => {
  try {
    if (!disabled) {
      onPress();
    }
  } catch (error) {
    console.error('Settings card press failed:', error);
    // Show error toast or fallback
  }
};
```

---

## 🔧 Component Utilities

### Error Boundaries
Each component implements error boundaries to prevent app crashes:

```typescript
// Component-level error handling
const [hasError, setHasError] = useState(false);

if (hasError) {
  return <ComponentErrorFallback onRetry={() => setHasError(false)} />;
}
```

### Loading States
Components handle loading states gracefully:

```typescript
const [isLoading, setIsLoading] = useState(false);

if (isLoading) {
  return <ComponentSkeleton />;
}
```

### Validation
Input validation with user feedback:

```typescript
const [validationError, setValidationError] = useState<string | null>(null);

const validateInput = (value: string) => {
  if (!value.trim()) {
    setValidationError('This field is required');
    return false;
  }
  setValidationError(null);
  return true;
};
```

---

## 🎨 Styling and Themes

### Theme Integration
All components automatically adapt to the current theme:

```typescript
const theme = useTheme();
const styles = createStyles(theme);

// Component automatically uses theme colors
<View style={[styles.container, { backgroundColor: theme.colors.background }]}>
```

### Responsive Design
Components adapt to different screen sizes:

```typescript
const { width } = useWindowDimensions();
const isTablet = width > 768;

// Responsive layout
<View style={[styles.container, isTablet && styles.tabletContainer]}>
```

### Accessibility
Components include accessibility features:

```typescript
<Pressable
  accessible={true}
  accessibilityLabel={`${category.name} category with ${category.adCount} ads`}
  accessibilityRole="button"
  accessibilityHint="Double tap to view category"
>
```

---

## 🧪 Testing Components

### Component Testing
Each component includes comprehensive tests:

```typescript
describe('CategoryCard', () => {
  it('renders correctly with category data', () => {
    const { getByText } = render(<CategoryCard {...mockProps} />);
    expect(getByText('Cars')).toBeTruthy();
  });

  it('handles press events correctly', () => {
    const mockOnPress = jest.fn();
    const { getByRole } = render(
      <CategoryCard {...mockProps} onPress={mockOnPress} />
    );
    
    fireEvent.press(getByRole('button'));
    expect(mockOnPress).toHaveBeenCalledWith('cars');
  });
});
```

### Integration Testing
Components are tested in integration scenarios:

```typescript
describe('Search Integration', () => {
  it('filters products correctly', () => {
    const { getByPlaceholderText, getByText } = render(<SearchScreen />);
    
    const searchInput = getByPlaceholderText('Search ads...');
    fireEvent.changeText(searchInput, 'iPhone');
    
    expect(getByText('iPhone 13 Pro')).toBeTruthy();
  });
});
```

This comprehensive component documentation ensures all components are properly documented, tested, and follow consistent patterns for maintainability and scalability.
