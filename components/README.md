# Components

This directory contains reusable React Native components for the OLX app.

## SettingsCard

A reusable component for displaying settings sections with support for language, theme, and security configurations.

### Props

```typescript
interface SettingsCardProps {
  type: 'language' | 'theme' | 'security';
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onPress?: () => void;
  onLanguageChange?: (language: 'en' | 'ar') => Promise<void>;
  onThemeChange?: () => void;
  onLogout?: () => void;
  currentLanguage?: 'en' | 'ar';
  isDarkMode?: boolean;
  isChangingLanguage?: boolean;
  showLanguageButtons?: boolean;
  showThemeToggle?: boolean;
  showLogoutButton?: boolean;
}
```

### Usage Examples

#### Language Settings Card
```tsx
<SettingsCard
  type="language"
  title="Language"
  subtitle="Choose your preferred language"
  icon="language"
  onLanguageChange={handleLanguageChange}
  currentLanguage={currentLanguage}
  isChangingLanguage={isChangingLanguage}
  showLanguageButtons={true}
/>
```

#### Theme Settings Card
```tsx
<SettingsCard
  type="theme"
  title="Theme"
  subtitle="Choose your preferred theme"
  icon={isDarkMode ? "moon" : "sunny"}
  onThemeChange={handleThemeChange}
  isDarkMode={isDarkMode}
  showThemeToggle={true}
/>
```

#### Security Settings Card
```tsx
<SettingsCard
  type="security"
  title="Security"
  subtitle="Account security and session management"
  icon="shield-checkmark"
  onLogout={handleLogout}
  showLogoutButton={true}
/>
```

### Features

- **Error Handling**: Built-in error handling with user-friendly error messages
- **Internationalization**: Full support for English and Arabic languages
- **Theme Support**: Automatically adapts to light/dark themes
- **Accessibility**: Proper touch targets and visual feedback
- **Responsive Design**: Adapts to different screen sizes
- **Type Safety**: Full TypeScript support with proper prop validation

### Error Handling

The component includes comprehensive error handling for:
- Language change failures
- Theme change failures
- Logout failures

All errors are displayed to the user with appropriate error messages in the current language.

### Styling

The component uses the app's theme system and automatically applies:
- Consistent spacing and typography
- Theme-aware colors and shadows
- Proper border radius and elevation
- Responsive touch targets
