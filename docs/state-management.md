# State Management Documentation

## Overview
The OLX Classifieds App uses Redux Toolkit for centralized state management, providing a predictable and scalable approach to managing application state. The state management system is designed to handle authentication, internationalization, theming, and application data efficiently.

## 🏗️ Store Architecture

### Store Structure
```
Root Store
├── Auth Slice (Authentication state)
├── Language Slice (Internationalization)
├── Theme Slice (UI theming)
└── Root Reducer
```

### Store Configuration
**File**: `/store/store.ts`

```typescript
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import languageReducer from './slices/languageSlice';
import themeReducer from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    language: languageReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

## 🔐 Auth Slice

**File**: `/store/slices/authSlice.ts`

### State Interface
```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

interface User {
  id: string;
  username: string;
  email?: string;
  profile?: UserProfile;
}
```

### Actions
```typescript
// Action creators
export const loginStart = createAction('auth/loginStart');
export const loginSuccess = createAction<{ user: User; token: string }>('auth/loginSuccess');
export const loginFailure = createAction<string>('auth/loginFailure');
export const logout = createAction('auth/logout');
export const clearError = createAction('auth/clearError');
```

### Reducer
```typescript
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginStart, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginSuccess, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginFailure, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
      })
      .addCase(logout, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
      })
      .addCase(clearError, (state) => {
        state.error = null;
      });
  },
});
```

### Selectors
```typescript
export const selectAuth = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectUser = (state: RootState) => state.auth.user;
export const selectAuthLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;
```

---

## 🌐 Language Slice

**File**: `/store/slices/languageSlice.ts`

### State Interface
```typescript
interface LanguageState {
  currentLanguage: 'en' | 'ar';
  availableLanguages: Language[];
  isLoading: boolean;
  error: string | null;
}

interface Language {
  code: 'en' | 'ar';
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
}
```

### Actions
```typescript
export const setLanguage = createAction<'en' | 'ar'>('language/setLanguage');
export const loadLanguages = createAction('language/loadLanguages');
export const loadLanguagesSuccess = createAction<Language[]>('language/loadLanguagesSuccess');
export const loadLanguagesFailure = createAction<string>('language/loadLanguagesFailure');
```

### Reducer
```typescript
const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(setLanguage, (state, action) => {
        state.currentLanguage = action.payload;
      })
      .addCase(loadLanguages, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadLanguagesSuccess, (state, action) => {
        state.isLoading = false;
        state.availableLanguages = action.payload;
      })
      .addCase(loadLanguagesFailure, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});
```

### Selectors
```typescript
export const selectLanguage = (state: RootState) => state.language;
export const selectCurrentLanguage = (state: RootState) => state.language.currentLanguage;
export const selectAvailableLanguages = (state: RootState) => state.language.availableLanguages;
export const selectLanguageLoading = (state: RootState) => state.language.isLoading;
```

---

## 🎨 Theme Slice

**File**: `/store/slices/themeSlice.ts`

### State Interface
```typescript
interface ThemeState {
  currentTheme: 'light' | 'dark';
  availableThemes: Theme[];
  isLoading: boolean;
  error: string | null;
}

interface Theme {
  id: 'light' | 'dark';
  name: string;
  colors: ColorScheme;
  typography: TypographyScheme;
  spacing: SpacingScheme;
}
```

### Actions
```typescript
export const setTheme = createAction<'light' | 'dark'>('theme/setTheme');
export const toggleTheme = createAction('theme/toggleTheme');
export const loadThemes = createAction('theme/loadThemes');
export const loadThemesSuccess = createAction<Theme[]>('theme/loadThemesSuccess');
export const loadThemesFailure = createAction<string>('theme/loadThemesFailure');
```

### Reducer
```typescript
const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(setTheme, (state, action) => {
        state.currentTheme = action.payload;
      })
      .addCase(toggleTheme, (state) => {
        state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
      })
      .addCase(loadThemes, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadThemesSuccess, (state, action) => {
        state.isLoading = false;
        state.availableThemes = action.payload;
      })
      .addCase(loadThemesFailure, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});
```

### Selectors
```typescript
export const selectTheme = (state: RootState) => state.theme;
export const selectCurrentTheme = (state: RootState) => state.theme.currentTheme;
export const selectAvailableThemes = (state: RootState) => state.theme.availableThemes;
export const selectThemeLoading = (state: RootState) => state.theme.isLoading;
```

---

## 🪝 Custom Hooks

### useAppDispatch
**File**: `/store/hooks/useAppDispatch.ts`

```typescript
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
```

### useAppSelector
**File**: `/store/hooks/useAppSelector.ts`

```typescript
import { useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState } from '../store';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

### useAuth
**File**: `/store/hooks/useAuth.ts`

```typescript
import { useAppSelector } from './useAppSelector';
import { selectAuth, selectIsAuthenticated, selectUser } from '../slices/authSlice';

export const useAuth = () => {
  const auth = useAppSelector(selectAuth);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);

  return {
    ...auth,
    isAuthenticated,
    user,
  };
};
```

### useTheme
**File**: `/store/hooks/useTheme.ts`

```typescript
import { useAppSelector } from './useAppSelector';
import { selectCurrentTheme } from '../slices/themeSlice';

export const useTheme = () => {
  const currentTheme = useAppSelector(selectCurrentTheme);
  
  return {
    currentTheme,
    isDark: currentTheme === 'dark',
    isLight: currentTheme === 'light',
  };
};
```

### useTranslation
**File**: `/store/hooks/useTranslation.ts`

```typescript
import { useAppSelector } from './useAppSelector';
import { selectCurrentLanguage } from '../slices/languageSlice';

export const useTranslation = () => {
  const currentLanguage = useAppSelector(selectCurrentLanguage);
  
  return {
    currentLanguage,
    isRTL: currentLanguage === 'ar',
    isLTR: currentLanguage === 'en',
  };
};
```

---

## 🔄 State Flow

### Authentication Flow
```
1. User enters credentials
2. LoginScreen dispatches loginStart
3. Auth service validates credentials
4. On success: loginSuccess dispatched
5. Store updates authentication state
6. Navigation redirects to Home
7. On failure: loginFailure dispatched
8. Error displayed to user
```

### Language Change Flow
```
1. User selects new language
2. LanguageSwitcher dispatches setLanguage
3. Store updates language state
4. i18n system reloads translations
5. UI updates with new language
6. RTL/LTR layout adjustments
```

### Theme Change Flow
```
1. User toggles theme
2. Settings dispatches toggleTheme
3. Store updates theme state
4. Theme system applies new colors
5. UI components re-render
6. AsyncStorage saves preference
```

---

## 💾 State Persistence

### AsyncStorage Integration
```typescript
// Persist authentication state
const persistConfig = {
  key: 'auth',
  storage: AsyncStorage,
  whitelist: ['user', 'token'],
};

// Persist theme preference
const themePersistConfig = {
  key: 'theme',
  storage: AsyncStorage,
  whitelist: ['currentTheme'],
};
```

### Secure Storage
```typescript
// Sensitive data stored securely
import { SecureStore } from 'expo-secure-store';

export const storeToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync('auth_token', token);
  } catch (error) {
    console.error('Failed to store token:', error);
  }
};
```

---

## 🚨 Error Handling

### Error State Management
```typescript
// Centralized error handling
const handleError = (error: unknown) => {
  const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
  
  // Log error for debugging
  console.error('Application error:', error);
  
  // Update error state
  dispatch(setError(errorMessage));
  
  // Show user-friendly message
  showErrorToast(errorMessage);
};
```

### Error Recovery
```typescript
// Automatic error recovery
const clearErrorAfterDelay = () => {
  setTimeout(() => {
    dispatch(clearError());
  }, 5000);
};

// Retry mechanisms
const retryOperation = async (operation: () => Promise<void>, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await operation();
      return;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
};
```

---

## 📊 Performance Optimization

### Memoized Selectors
```typescript
import { createSelector } from '@reduxjs/toolkit';

// Memoized selector for expensive calculations
export const selectFilteredProducts = createSelector(
  [selectProducts, selectSearchFilters],
  (products, filters) => {
    return products.filter(product => {
      // Complex filtering logic
      return matchesFilters(product, filters);
    });
  }
);
```

### State Normalization
```typescript
// Normalized state structure
interface NormalizedState {
  entities: {
    products: Record<string, Product>;
    categories: Record<string, Category>;
  };
  ids: {
    products: string[];
    categories: string[];
  };
}
```

---

## 🧪 Testing State Management

### Slice Testing
```typescript
describe('authSlice', () => {
  it('should handle login success', () => {
    const initialState = { isAuthenticated: false, user: null };
    const user = { id: '1', username: 'test' };
    const token = 'token123';
    
    const newState = authReducer(initialState, loginSuccess({ user, token }));
    
    expect(newState.isAuthenticated).toBe(true);
    expect(newState.user).toEqual(user);
    expect(newState.token).toBe(token);
  });
});
```

### Store Testing
```typescript
describe('store', () => {
  it('should handle authentication flow', () => {
    const store = createTestStore();
    
    store.dispatch(loginStart());
    expect(store.getState().auth.isLoading).toBe(true);
    
    store.dispatch(loginSuccess({ user: mockUser, token: 'token' }));
    expect(store.getState().auth.isAuthenticated).toBe(true);
  });
});
```

---

## 🔮 Future Enhancements

### Planned Features
- **Offline Support**: Redux Persist with offline-first architecture
- **Real-time Updates**: WebSocket integration for live data
- **Advanced Caching**: Intelligent data caching strategies
- **State Analytics**: User behavior tracking and analytics
- **Performance Monitoring**: State change performance metrics

### Scalability Considerations
- **Code Splitting**: Lazy-loaded reducers for large applications
- **Middleware Chain**: Custom middleware for specific features
- **State Partitioning**: Separate stores for different app sections
- **Memory Management**: Efficient state cleanup and garbage collection

This comprehensive state management system ensures the application maintains predictable state, handles errors gracefully, and scales efficiently as the application grows.
