# OLX App with Redux Toolkit & Theme System

This project is set up with Redux Toolkit for state management and includes a comprehensive theme system supporting both light and dark themes.

## Project Structure

```
OLX/
├── store/
│   ├── store.ts          # Redux store configuration
│   ├── slices/
│   │   ├── themeSlice.ts # Theme state management
│   │   └── languageSlice.ts # Language state management
│   └── hooks/
│       ├── index.ts      # Hook exports
│       ├── useAppDispatch.ts
│       ├── useAppSelector.ts
│       ├── useTheme.ts   # Custom theme hook
│       └── useTranslation.ts # Custom translation hook
├── i18n/
│   ├── config.ts         # i18n configuration
│   └── translations/
│       ├── en.json       # English translations
│       └── ar.json       # Arabic translations
├── components/
│   └── LanguageSwitcher.tsx # Language switcher component
├── helpers/
│   └── themes.ts         # Theme color definitions
├── App.tsx               # Main app with theme and i18n demo
└── package.json
```

## Features

- **Redux Toolkit**: Modern Redux with simplified setup
- **Theme System**: Light and dark theme support
- **Internationalization (i18n)**: English and Arabic language support with RTL support
- **Type Safety**: Full TypeScript support
- **Error Handling**: Robust error handling to prevent app crashes
- **Custom Hooks**: Easy-to-use hooks for theme and translation management

## Theme Colors

The app includes two predefined themes:

### Light Theme
- Primary: #007AFF (iOS Blue)
- Background: #FFFFFF (White)
- Text: #000000 (Black)
- Surface: #F2F2F7 (Light Gray)

### Dark Theme
- Primary: #0A84FF (iOS Dark Blue)
- Background: #000000 (Black)
- Text: #FFFFFF (White)
- Surface: #1C1C1E (Dark Gray)

## Usage

### Using the Theme Hook

```typescript
import { useTheme } from './store/hooks/useTheme';

const MyComponent = () => {
  const { colors, mode, toggleTheme, setTheme, isDarkMode } = useTheme();

  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text style={{ color: colors.text }}>
        Current theme: {mode}
      </Text>
      <TouchableOpacity onPress={toggleTheme}>
        <Text>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### Using the Translation Hook

```typescript
import { useTranslation } from './store/hooks/useTranslation';

const MyComponent = () => {
  const { t, currentLanguage, isRTL, direction } = useTranslation();

  return (
    <View style={{ direction: direction }}>
      <Text>{t('common.welcome')}</Text>
      <Text>{t('common.currentLanguage')}: {currentLanguage}</Text>
      <Text>{t('common.direction')}: {isRTL ? 'RTL' : 'LTR'}</Text>
    </View>
  );
};
```

### Available Theme Actions

- `toggleTheme()`: Switches between light and dark themes
- `setTheme('light' | 'dark')`: Sets a specific theme
- `colors`: Object containing all theme colors
- `mode`: Current theme mode ('light' | 'dark')
- `isDarkMode`: Boolean indicating if dark theme is active

### Available Translation Actions

- `t(key)`: Translates a key to the current language
- `currentLanguage`: Current language code ('en' | 'ar')
- `isRTL`: Boolean indicating if current language is RTL
- `direction`: Text direction ('ltr' | 'rtl')
- `changeLanguage(lang)`: Changes the current language

### Using Theme Colors

```typescript
const { colors } = useTheme();

// Apply theme colors to components
<View style={{ backgroundColor: colors.background }}>
  <Text style={{ color: colors.text }}>
    Themed Text
  </Text>
  <TouchableOpacity style={{ backgroundColor: colors.primary }}>
    <Text style={{ color: colors.background }}>
      Primary Button
    </Text>
  </TouchableOpacity>
</View>
```

## Error Handling

The theme system includes comprehensive error handling:

- All theme actions are wrapped in try-catch blocks
- Errors are logged to console without crashing the app
- Graceful fallbacks ensure the app remains functional

## Getting Started

1. Install dependencies: `npm install`
2. Start the app: `npm start`
3. Use the theme toggle button to switch between themes
4. Use the language switcher to change between English and Arabic
5. Observe how all UI elements adapt to the selected theme and language
6. Notice RTL support for Arabic language

## Adding New Themes

To add new themes, modify `helpers/themes.ts`:

```typescript
export const customTheme: ThemeColors = {
  primary: '#YOUR_COLOR',
  // ... other colors
};
```

Then add it to your theme slice and update the logic accordingly.

## Adding New Languages

To add new languages:

1. Create a new translation file in `i18n/translations/` (e.g., `fr.json`)
2. Update `i18n/config.ts` to include the new language
3. Add the language to the `supportedLanguages` array
4. Update the language slice if needed

Example:
```typescript
// i18n/config.ts
export const i18nConfig: I18nConfig = {
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'ar', 'fr'],
  fallbackLanguage: 'en',
  rtlLanguages: ['ar', 'he'],
};
```
