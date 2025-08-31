# OLX Classifieds App - Technical Documentation

## Overview
This is a comprehensive React Native application built for the Technical Assessment – Mobile Developer Engineer position. The app is a classifieds platform that allows users to browse, search, and view advertisements across multiple categories.

## 📱 Project Features
- **Authentication System**: Login/Logout functionality with static credentials
- **Multi-language Support**: Arabic and English localization
- **Category-based Navigation**: Browse ads by different categories
- **Advanced Search**: Filter ads by title, price, location, and category
- **Responsive Design**: Modern UI following OLX Lebanon app design patterns
- **State Management**: Redux-based state management with TypeScript
- **Navigation**: React Navigation with stack and tab navigation

## 🏗️ Architecture
The project follows a scalable, enterprise-grade architecture suitable for large-scale applications:

- **Component-based Architecture**: Reusable UI components
- **Redux Store**: Centralized state management
- **Service Layer**: Data abstraction and API simulation
- **Navigation Layer**: Hierarchical navigation structure
- **Internationalization**: Multi-language support system
- **Theme System**: Dynamic theming with light/dark mode support

## 📁 Project Structure
```
OLX/
├── components/          # Reusable UI components
├── screens/            # Application screens
├── navigation/         # Navigation configuration
├── store/             # Redux store and slices
├── services/          # Data services and API simulation
├── hooks/             # Custom React hooks
├── i18n/              # Internationalization
├── helpers/           # Utility functions and themes
└── assets/            # Images and static assets
```

## 🚀 Getting Started
1. **Installation**: `npm install`
2. **iOS Setup**: `cd ios && pod install`
3. **Run iOS**: `npx react-native run-ios`
4. **Run Android**: `npx react-native run-android`

## 📚 Documentation Index
- [Technical Architecture](./architecture.md) - Detailed system architecture
- [Component Documentation](./components.md) - UI component specifications
- [Screen Implementation](./screens.md) - Screen-by-screen implementation details
- [State Management](./state-management.md) - Redux store and state flow
- [Navigation Guide](./navigation.md) - Navigation structure and flow
- [Internationalization](./i18n.md) - Multi-language implementation
- [Data Models](./data-models.md) - Data structures and types
- [Testing Guide](./testing.md) - Testing strategies and examples
- [Deployment Guide](./deployment.md) - Build and deployment instructions
- [API Documentation](./api.md) - Service layer and data handling

## 🎯 Assessment Requirements Met
✅ **Login/Logout Screen** - Implemented with static credentials  
✅ **Home Screen** - Category-based ad browsing  
✅ **Search Screen** - Advanced filtering capabilities  
✅ **Ad Details Screen** - Comprehensive ad information display  
✅ **Multi-language Support** - Arabic and English  
✅ **Static Data** - No external API dependencies  
✅ **Promise-based Loading** - Simulated network requests  
✅ **Category Diversity** - Cars, Apartments, Mobiles  
✅ **Search Filtering** - Title, Price, Location, Category  

## 🔧 Technologies Used
- **React Native** - Cross-platform mobile development
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **React Navigation** - Navigation system
- **i18next** - Internationalization
- **React Native Vector Icons** - Icon system
- **AsyncStorage** - Local data persistence

## 📱 Supported Platforms
- iOS (13.0+)
- Android (API 21+)

## 🤝 Contributing
This project follows enterprise-grade coding standards:
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Component-based architecture
- Comprehensive error handling
- Performance optimization

## 📄 License
This project is created for technical assessment purposes.
