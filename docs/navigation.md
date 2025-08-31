# Navigation Documentation

## Overview
The OLX Classifieds App implements a sophisticated navigation system using React Navigation v6, providing seamless user experience with proper authentication flows, tab navigation, and stack navigation. The navigation architecture follows enterprise-grade patterns for scalability and maintainability.

## 🏗️ Navigation Architecture

### Navigation Hierarchy
```
NavigationContainer
├── RootStackNavigator
│   ├── AuthStack (Login/Logout)
│   └── MainApp
│       ├── BottomTabNavigator
│       │   ├── HomeStack
│       │   │   ├── HomeScreen
│       │   │   ├── SearchScreen
│       │   │   └── AdDetailsScreen
│       │   └── SettingsStack
│       │       └── SettingsScreen
│       └── StackNavigator
│           └── Modal Screens
```

### Navigation Types
**File**: `/navigation/types.ts`

```typescript
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Search: undefined;
  AdDetails: { id: string };
  Category: { id: string };
};

export type SettingsStackParamList = {
  Settings: undefined;
  LanguageSettings: undefined;
  ThemeSettings: undefined;
  About: undefined;
};

export type BottomTabParamList = {
  HomeStack: undefined;
  SettingsStack: undefined;
};
```

---

## 🔐 Authentication Navigation

### AuthStack Navigator
**File**: `/navigation/AuthStack.tsx`

```typescript
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/auth/LoginScreen';

const Stack = createStackNavigator<AuthStackParamList>();

export const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};
```

### Authentication Flow
```typescript
// Navigation guard based on authentication state
const NavigationContainer = () => {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainApp /> : <AuthStack />}
    </NavigationContainer>
  );
};
```

### Login Navigation
```typescript
// Successful login navigation
const handleLoginSuccess = () => {
  try {
    dispatch(loginSuccess({ user, token }));
    // Navigation will automatically redirect to MainApp
  } catch (error) {
    console.error('Login navigation failed:', error);
    // Graceful error handling
  }
};
```

---

## 🏠 Main Application Navigation

### RootStack Navigator
**File**: `/navigation/RootStack.tsx`

```typescript
import { createStackNavigator } from '@react-navigation/stack';
import { AuthStack } from './AuthStack';
import { MainApp } from './MainApp';

const Stack = createStackNavigator<RootStackParamList>();

export const RootStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Auth" component={AuthStack} />
      <Stack.Screen name="Main" component={MainApp} />
    </Stack.Navigator>
  );
};
```

### MainApp Component
**File**: `/navigation/MainApp.tsx`

```typescript
import { BottomTabNavigator } from './BottomTabNavigator';

export const MainApp = () => {
  return <BottomTabNavigator />;
};
```

---

## 📱 Bottom Tab Navigation

### BottomTabNavigator
**File**: `/navigation/BottomTabNavigator.tsx`

```typescript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeStackTab } from './HomeStackTab';
import { SettingsTab } from './SettingsTab';
import { useTheme } from '../store/hooks/useTheme';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.background,
          borderTopColor: theme.colors.border,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="HomeStack"
        component={HomeStackTab}
        options={{
          tabBarLabel: t('navigation.home'),
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="SettingsStack"
        component={SettingsTab}
        options={{
          tabBarLabel: t('navigation.settings'),
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
```

---

## 🏠 Home Stack Navigation

### HomeStackTab
**File**: `/navigation/HomeStackTab.tsx`

```typescript
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/home/SearchScreen';
import AdDetailsScreen from '../screens/home/AdDetailsScreen';

const Stack = createStackNavigator<HomeStackParamList>();

export const HomeStackTab = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: t('navigation.home'),
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          title: t('navigation.search'),
        }}
      />
      <Stack.Screen
        name="AdDetails"
        component={AdDetailsScreen}
        options={{
          title: t('navigation.adDetails'),
        }}
      />
    </Stack.Navigator>
  );
};
```

---

## ⚙️ Settings Stack Navigation

### SettingsTab
**File**: `/navigation/SettingsTab.tsx`

```typescript
import { createStackNavigator } from '@react-navigation/stack';
import SettingsScreen from '../screens/settings/SettingsScreen';

const Stack = createStackNavigator<SettingsStackParamList>();

export const SettingsTab = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
      }}
    >
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: t('navigation.settings'),
        }}
      />
    </Stack.Navigator>
  );
};
```

---

## 🔄 Navigation Flow

### Screen Navigation Patterns

#### 1. Home to Search
```typescript
// Navigate to search screen
const navigateToSearch = () => {
  try {
    navigation.navigate('Search');
  } catch (error) {
    console.error('Navigation to search failed:', error);
    // Fallback behavior
  }
};
```

#### 2. Search to Ad Details
```typescript
// Navigate to ad details with parameters
const navigateToAdDetails = (adId: string) => {
  try {
    navigation.navigate('AdDetails', { id: adId });
  } catch (error) {
    console.error('Navigation to ad details failed:', error);
    // Show error message
  }
};
```

#### 3. Category Navigation
```typescript
// Navigate to category with parameters
const navigateToCategory = (categoryId: string) => {
  try {
    navigation.navigate('Category', { id: categoryId });
  } catch (error) {
    console.error('Navigation to category failed:', error);
    // Fallback navigation
  }
};
```

---

## 🎨 Navigation Styling

### Theme Integration
```typescript
// Dynamic navigation styling based on theme
const navigationTheme = {
  dark: false,
  colors: {
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.error,
  },
};
```

### Custom Headers
```typescript
// Custom header component
const CustomHeader = ({ title, onBack }: CustomHeaderProps) => (
  <View style={styles.header}>
    <TouchableOpacity onPress={onBack} style={styles.backButton}>
      <Icon name="arrow-back" size={24} color={theme.colors.text} />
    </TouchableOpacity>
    <Text style={[styles.title, { color: theme.colors.text }]}>
      {title}
    </Text>
  </View>
);
```

---

## 🔐 Navigation Guards

### Authentication Guards
```typescript
// Route protection based on authentication
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    if (!isAuthenticated) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Auth' }],
      });
    }
  }, [isAuthenticated, navigation]);

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};
```

### Permission Guards
```typescript
// Feature-based navigation guards
const canAccessFeature = (feature: string): boolean => {
  const user = useAuth().user;
  return user?.permissions?.includes(feature) || false;
};

const FeatureRoute = ({ feature, children }: FeatureRouteProps) => {
  if (!canAccessFeature(feature)) {
    return <AccessDenied />;
  }

  return <>{children}</>;
};
```

---

## 📱 Platform-Specific Navigation

### iOS Navigation
```typescript
// iOS-specific navigation options
const iosNavigationOptions = {
  gestureEnabled: true,
  gestureResponseDistance: 50,
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
  headerBackTitleVisible: false,
};
```

### Android Navigation
```typescript
// Android-specific navigation options
const androidNavigationOptions = {
  gestureEnabled: true,
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalAndroid,
  headerBackTitleVisible: false,
  headerTitleAlign: 'center',
};
```

---

## 🔄 Navigation State Management

### Navigation State Persistence
```typescript
// Persist navigation state
const navigationRef = useRef<NavigationContainerRef>(null);

const onStateChange = (state: NavigationState | undefined) => {
  if (state) {
    AsyncStorage.setItem('navigationState', JSON.stringify(state));
  }
};

const restoreNavigationState = async () => {
  try {
    const savedState = await AsyncStorage.getItem('navigationState');
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error('Failed to restore navigation state:', error);
  }
  return undefined;
};
```

### Deep Linking
```typescript
// Deep link configuration
const linking = {
  prefixes: ['olx://', 'https://olx.com'],
  config: {
    screens: {
      Auth: 'auth',
      Main: {
        screens: {
          HomeStack: {
            screens: {
              Home: 'home',
              Search: 'search',
              AdDetails: 'ad/:id',
            },
          },
          SettingsStack: {
            screens: {
              Settings: 'settings',
            },
          },
        },
      },
    },
  },
};
```

---

## 🚨 Error Handling

### Navigation Error Boundaries
```typescript
// Navigation error handling
const handleNavigationError = (error: Error) => {
  console.error('Navigation error:', error);
  
  // Show user-friendly error message
  Alert.alert(
    'Navigation Error',
    'Something went wrong. Please try again.',
    [{ text: 'OK' }]
  );
  
  // Fallback navigation
  navigation.navigate('Home');
};
```

### Safe Navigation
```typescript
// Safe navigation with error handling
const safeNavigate = (routeName: string, params?: object) => {
  try {
    if (navigation.canGoBack()) {
      navigation.navigate(routeName as never, params as never);
    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: routeName as never, params: params as never }],
      });
    }
  } catch (error) {
    console.error('Safe navigation failed:', error);
    // Fallback behavior
  }
};
```

---

## 🧪 Navigation Testing

### Navigation Testing
```typescript
// Test navigation behavior
describe('Navigation', () => {
  it('should navigate to search screen', () => {
    const { getByText } = render(<HomeScreen />);
    
    fireEvent.press(getByText('Search'));
    
    expect(mockNavigation.navigate).toHaveBeenCalledWith('Search');
  });

  it('should pass correct parameters to ad details', () => {
    const { getByText } = render(<ProductCard product={mockProduct} />);
    
    fireEvent.press(getByText(mockProduct.title));
    
    expect(mockNavigation.navigate).toHaveBeenCalledWith('AdDetails', {
      id: mockProduct.id,
    });
  });
});
```

### Mock Navigation
```typescript
// Mock navigation for testing
const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  reset: jest.fn(),
  canGoBack: jest.fn(() => true),
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => mockNavigation,
  useRoute: () => ({ params: {} }),
}));
```

---

## 🔮 Future Enhancements

### Planned Features
- **Gesture Navigation**: Advanced gesture-based navigation
- **Animation Transitions**: Custom screen transition animations
- **Navigation Analytics**: User navigation pattern tracking
- **Smart Navigation**: AI-powered navigation suggestions
- **Offline Navigation**: Navigation state persistence for offline use

### Performance Optimizations
- **Lazy Loading**: Screen components loaded on demand
- **Navigation Caching**: Intelligent navigation state caching
- **Memory Management**: Efficient navigation memory usage
- **Bundle Splitting**: Navigation-based code splitting

This comprehensive navigation system ensures smooth user experience, proper authentication flows, and scalable architecture for future enhancements.
