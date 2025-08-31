# Deployment Guide

## Overview
This document provides comprehensive deployment instructions for the OLX Classifieds App, covering build processes, app store deployment, and continuous integration/deployment (CI/CD) pipelines. The deployment process follows enterprise-grade standards for reliability and scalability.

## 🏗️ Build Configuration

### Environment Configuration
**File**: `.env.example`

```bash
# App Configuration
APP_NAME=OLX Classifieds
APP_BUNDLE_ID=com.olx.classifieds
APP_VERSION=1.0.0
APP_BUILD_NUMBER=1

# API Configuration
API_BASE_URL=https://api.olx.com
API_TIMEOUT=30000

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_CRASH_REPORTING=true
ENABLE_PUSH_NOTIFICATIONS=true

# Build Configuration
BUILD_TYPE=release
ENABLE_SOURCEMAPS=true
ENABLE_HERMES=true
```

### Metro Configuration
**File**: `metro.config.js`

```javascript
const { getDefaultConfig } = require('metro-config');

module.exports = (async () => {
  const {
    resolver: { sourceExts, assetExts },
  } = await getDefaultConfig();

  return {
    transformer: {
      getTransformOptions: async () => ({
        transform: {
          experimentalImportSupport: false,
          inlineRequires: true,
        },
      }),
      babelTransformerPath: require.resolve('react-native-svg-transformer'),
    },
    resolver: {
      assetExts: assetExts.filter(ext => ext !== 'svg'),
      sourceExts: [...sourceExts, 'svg'],
    },
  };
})();
```

---

## 📱 iOS Build Process

### Prerequisites
- **Xcode**: Latest stable version (15.0+)
- **iOS SDK**: iOS 13.0+
- **CocoaPods**: Latest version
- **Apple Developer Account**: For app store deployment

### Build Commands
```bash
# Install iOS dependencies
cd ios && pod install && cd ..

# Clean build
npx react-native clean

# Build for iOS Simulator
npx react-native run-ios --simulator="iPhone 15 Pro"

# Build for iOS Device
npx react-native run-ios --device="Your Device Name"

# Build Release for Archive
cd ios
xcodebuild -workspace OLX.xcworkspace \
  -scheme OLX \
  -configuration Release \
  -destination generic/platform=iOS \
  -archivePath build/OLX.xcarchive \
  archive

# Build IPA for Distribution
xcodebuild -exportArchive \
  -archivePath build/OLX.xcarchive \
  -exportPath build/IPA \
  -exportOptionsPlist exportOptions.plist
```

### iOS Project Configuration
**File**: `ios/OLX/Info.plist`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleDisplayName</key>
  <string>OLX Classifieds</string>
  
  <key>CFBundleIdentifier</key>
  <string>com.olx.classifieds</string>
  
  <key>CFBundleVersion</key>
  <string>1.0.0</string>
  
  <key>CFBundleShortVersionString</key>
  <string>1.0.0</string>
  
  <key>LSRequiresIPhoneOS</key>
  <true/>
  
  <key>UILaunchStoryboardName</key>
  <string>LaunchScreen</string>
  
  <key>UIRequiredDeviceCapabilities</key>
  <array>
    <string>armv7</string>
  </array>
  
  <key>UISupportedInterfaceOrientations</key>
  <array>
    <string>UIInterfaceOrientationPortrait</string>
    <string>UIInterfaceOrientationLandscapeLeft</string>
    <string>UIInterfaceOrientationLandscapeRight</string>
  </array>
  
  <key>NSCameraUsageDescription</key>
  <string>This app needs access to camera to take photos of items for sale.</string>
  
  <key>NSPhotoLibraryUsageDescription</key>
  <string>This app needs access to photo library to select images for items.</string>
  
  <key>NSLocationWhenInUseUsageDescription</key>
  <string>This app needs access to location to show nearby ads and set your location.</string>
</dict>
</plist>
```

### Export Options
**File**: `ios/exportOptions.plist`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>app-store</string>
  
  <key>teamID</key>
  <string>YOUR_TEAM_ID</string>
  
  <key>signingStyle</key>
  <string>automatic</string>
  
  <key>stripSwiftSymbols</key>
  <true/>
  
  <key>uploadBitcode</key>
  <false/>
  
  <key>uploadSymbols</key>
  <true/>
</dict>
</plist>
```

---

## 🤖 Android Build Process

### Prerequisites
- **Android Studio**: Latest stable version
- **Android SDK**: API 21+ (Android 5.0+)
- **Java Development Kit**: JDK 11 or 17
- **Gradle**: Latest stable version

### Build Commands
```bash
# Clean build
npx react-native clean

# Build for Android Emulator
npx react-native run-android --variant=debug

# Build for Android Device
npx react-native run-android --variant=release

# Build Release APK
cd android
./gradlew assembleRelease

# Build Release AAB (App Bundle)
./gradlew bundleRelease

# Build with specific flavor
./gradlew assembleProductionRelease
```

### Android Project Configuration
**File**: `android/app/build.gradle`

```gradle
android {
    compileSdkVersion 34
    buildToolsVersion "34.0.0"
    
    defaultConfig {
        applicationId "com.olx.classifieds"
        minSdkVersion 21
        targetSdkVersion 34
        versionCode 1
        versionName "1.0.0"
        
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"
    }
    
    buildTypes {
        release {
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
            signingConfig signingConfigs.release
        }
        
        debug {
            minifyEnabled false
            debuggable true
        }
    }
    
    flavorDimensions "environment"
    productFlavors {
        production {
            dimension "environment"
            applicationIdSuffix ""
            versionNameSuffix ""
            buildConfigField "String", "API_BASE_URL", "\"https://api.olx.com\""
        }
        
        staging {
            dimension "environment"
            applicationIdSuffix ".staging"
            versionNameSuffix "-staging"
            buildConfigField "String", "API_BASE_URL", "\"https://staging-api.olx.com\""
        }
        
        development {
            dimension "environment"
            applicationIdSuffix ".dev"
            versionNameSuffix "-dev"
            buildConfigField "String", "API_BASE_URL", "\"https://dev-api.olx.com\""
        }
    }
    
    signingConfigs {
        release {
            storeFile file('olx-release-key.keystore')
            storePassword System.getenv('KEYSTORE_PASSWORD')
            keyAlias System.getenv('KEY_ALIAS')
            keyPassword System.getenv('KEY_PASSWORD')
        }
    }
}

dependencies {
    implementation fileTree(dir: "libs", include: ["*.jar"])
    implementation "com.facebook.react:react-native:+"
    implementation "androidx.swiperefreshlayout:swiperefreshlayout:1.1.0"
    
    debugImplementation("com.facebook.flipper:flipper:${FLIPPER_VERSION}")
    debugImplementation("com.facebook.flipper:flipper-network-plugin:${FLIPPER_VERSION}")
    debugImplementation("com.facebook.flipper:flipper-fresco-plugin:${FLIPPER_VERSION}")
    
    if (enableHermes) {
        implementation("com.facebook.react:hermes-engine:+")
    } else {
        implementation jscFlavor
    }
}
```

### ProGuard Configuration
**File**: `android/app/proguard-rules.pro`

```proguard
# React Native
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }

# Keep native methods
-keepclassmembers class * {
    native <methods>;
}

# Keep React Native modules
-keep class com.olx.classifieds.** { *; }

# Keep navigation
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.gesturehandler.** { *; }

# Keep vector icons
-keep class com.oblador.vectoricons.** { *; }

# Keep AsyncStorage
-keep class com.reactnativecommunity.asyncstorage.** { *; }

# Keep Redux
-keep class com.redux.** { *; }
-keep class * implements com.redux.** { *; }

# Keep i18n
-keep class com.i18n.** { *; }

# Keep crash reporting
-keep class com.crashlytics.** { *; }
-keep class io.fabric.** { *; }

# Keep analytics
-keep class com.google.android.gms.analytics.** { *; }
-keep class com.google.android.gms.measurement.** { *; }
```

---

## 🚀 CI/CD Pipeline

### GitHub Actions Workflow
**File**: `.github/workflows/deploy.yml`

```yaml
name: Deploy OLX App

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '18'
  JAVA_VERSION: '17'

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: ${{ env.NODE_VERSION }}
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test -- --coverage --watchAll=false
      
    - name: Upload coverage
      uses: codecov/codecov-action@v3
      
  build-android:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
      
    - name: Setup Java
      uses: actions/setup-java@v4
      with:
        distribution: 'temurin'
        java-version: ${{ env.JAVA_VERSION }}
        
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: ${{ env.NODE_VERSION }}
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Setup Android SDK
      uses: android-actions/setup-android@v2
      
    - name: Build Android APK
      run: |
        cd android
        ./gradlew assembleRelease
      env:
        KEYSTORE_PASSWORD: ${{ secrets.KEYSTORE_PASSWORD }}
        KEY_ALIAS: ${{ secrets.KEY_ALIAS }}
        KEY_PASSWORD: ${{ secrets.KEY_PASSWORD }}
        
    - name: Upload Android APK
      uses: actions/upload-artifact@v4
      with:
        name: android-apk
        path: android/app/build/outputs/apk/release/app-release.apk
        
  build-ios:
    needs: test
    runs-on: macos-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Checkout code
      uses: actions/checkout@v4
      
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: ${{ env.NODE_VERSION }}
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Install iOS dependencies
      run: |
        cd ios
        pod install
        cd ..
        
    - name: Build iOS Archive
      run: |
        cd ios
        xcodebuild -workspace OLX.xcworkspace \
          -scheme OLX \
          -configuration Release \
          -destination generic/platform=iOS \
          -archivePath build/OLX.xcarchive \
          archive
          
    - name: Build iOS IPA
      run: |
        cd ios
        xcodebuild -exportArchive \
          -archivePath build/OLX.xcarchive \
          -exportPath build/IPA \
          -exportOptionsPlist exportOptions.plist
          
    - name: Upload iOS IPA
      uses: actions/upload-artifact@v4
      with:
        name: ios-ipa
        path: ios/build/IPA/OLX.ipa
        
  deploy-staging:
    needs: [build-android, build-ios]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/develop'
    
    steps:
    - name: Deploy to staging
      run: |
        echo "Deploying to staging environment"
        # Add your staging deployment logic here
        
  deploy-production:
    needs: [build-android, build-ios]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - name: Deploy to production
      run: |
        echo "Deploying to production environment"
        # Add your production deployment logic here
```

---

## 📱 App Store Deployment

### iOS App Store

#### 1. App Store Connect Setup
```bash
# Create app record in App Store Connect
# Set bundle ID, app name, and other metadata

# Configure app information
- App Name: OLX Classifieds
- Subtitle: Buy and sell anything
- Keywords: classifieds, marketplace, buy, sell
- Description: Comprehensive classifieds app for Lebanon
- Category: Business
- Subcategory: Business
```

#### 2. App Store Screenshots
```bash
# Required screenshot sizes
- iPhone 6.7" Display: 1290 x 2796 px
- iPhone 6.5" Display: 1242 x 2688 px
- iPhone 5.5" Display: 1242 x 2208 px
- iPad Pro 12.9" Display: 2048 x 2732 px
- iPad Pro 11" Display: 1668 x 2388 px
```

#### 3. App Store Review
```bash
# Submit for review
1. Upload build to App Store Connect
2. Fill out review information
3. Submit for review
4. Wait for Apple review (typically 24-48 hours)
5. Release to App Store
```

### Google Play Store

#### 1. Google Play Console Setup
```bash
# Create app in Google Play Console
# Set package name, app title, and other metadata

# Configure app information
- App Name: OLX Classifieds
- Short Description: Buy and sell anything
- Full Description: Comprehensive classifieds app for Lebanon
- Category: Business
- Tags: classifieds, marketplace, buy, sell
```

#### 2. Play Store Screenshots
```bash
# Required screenshot sizes
- Phone: 1080 x 1920 px (minimum)
- 7-inch tablet: 1200 x 1920 px
- 10-inch tablet: 1920 x 1200 px
```

#### 3. Play Store Review
```bash
# Submit for review
1. Upload AAB to Play Console
2. Fill out store listing
3. Set up content rating
4. Submit for review
5. Wait for Google review (typically 1-3 days)
6. Release to Play Store
```

---

## 🔧 Build Scripts

### Package.json Scripts
```json
{
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "start": "react-native start",
    "test": "jest",
    "lint": "eslint . --ext .js,.jsx,.ts,.tsx",
    "lint:fix": "eslint . --ext .js,.jsx,.ts,.tsx --fix",
    "type-check": "tsc --noEmit",
    "clean": "react-native clean",
    "build:android:debug": "cd android && ./gradlew assembleDebug",
    "build:android:release": "cd android && ./gradlew assembleRelease",
    "build:android:bundle": "cd android && ./gradlew bundleRelease",
    "build:ios:simulator": "cd ios && xcodebuild -workspace OLX.xcworkspace -scheme OLX -configuration Debug -destination 'platform=iOS Simulator,name=iPhone 15 Pro' build",
    "build:ios:device": "cd ios && xcodebuild -workspace OLX.xcworkspace -scheme OLX -configuration Release -destination generic/platform=iOS archive",
    "deploy:staging": "npm run build:android:release && npm run build:ios:device",
    "deploy:production": "npm run build:android:bundle && npm run build:ios:device",
    "postinstall": "cd ios && pod install"
  }
}
```

### Build Scripts
**File**: `scripts/build.sh`

```bash
#!/bin/bash

# Build script for OLX Classifieds App

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="OLX Classifieds"
BUILD_TYPE=${1:-release}
PLATFORM=${2:-both}

echo -e "${GREEN}Building $APP_NAME...${NC}"
echo -e "${YELLOW}Build Type: $BUILD_TYPE${NC}"
echo -e "${YELLOW}Platform: $PLATFORM${NC}"

# Clean previous builds
echo -e "${YELLOW}Cleaning previous builds...${NC}"
npm run clean

# Install dependencies
echo -e "${YELLOW}Installing dependencies...${NC}"
npm ci

# Build based on platform
if [ "$PLATFORM" = "android" ] || [ "$PLATFORM" = "both" ]; then
    echo -e "${YELLOW}Building Android...${NC}"
    
    if [ "$BUILD_TYPE" = "release" ]; then
        npm run build:android:release
    else
        npm run build:android:debug
    fi
    
    echo -e "${GREEN}Android build completed!${NC}"
fi

if [ "$PLATFORM" = "ios" ] || [ "$PLATFORM" = "both" ]; then
    echo -e "${YELLOW}Building iOS...${NC}"
    
    # Install iOS dependencies
    cd ios && pod install && cd ..
    
    if [ "$BUILD_TYPE" = "release" ]; then
        npm run build:ios:device
    else
        npm run build:ios:simulator
    fi
    
    echo -e "${GREEN}iOS build completed!${NC}"
fi

echo -e "${GREEN}Build completed successfully!${NC}"
```

---

## 📊 Build Monitoring

### Build Metrics
```bash
# Build time tracking
BUILD_START_TIME=$(date +%s)

# ... build process ...

BUILD_END_TIME=$(date +%s)
BUILD_DURATION=$((BUILD_END_TIME - BUILD_START_TIME))

echo "Build completed in $BUILD_DURATION seconds"

# Bundle size analysis
npx react-native-bundle-visualizer

# Performance profiling
npx react-native run-android --variant=release --profile
```

### Build Notifications
```yaml
# Add to GitHub Actions workflow
- name: Notify build status
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    channel: '#builds'
    text: 'Build ${{ job.status }} for ${{ github.repository }}#${{ github.run_number }}'
  if: always()
```

---

## 🔐 Security Considerations

### Code Signing
```bash
# iOS Code Signing
# Use automatic code signing in Xcode
# Or configure manual signing with distribution certificates

# Android Code Signing
# Store keystore securely
# Use environment variables for passwords
# Never commit keystore files to repository
```

### Environment Variables
```bash
# Store sensitive information in environment variables
export KEYSTORE_PASSWORD="your_keystore_password"
export KEY_ALIAS="your_key_alias"
export KEY_PASSWORD="your_key_password"
export APP_STORE_CONNECT_API_KEY="your_api_key"
```

---

## 🚨 Troubleshooting

### Common Build Issues

#### iOS Build Issues
```bash
# Pod install issues
cd ios && pod deintegrate && pod install

# Xcode build issues
# Clean build folder in Xcode
# Product -> Clean Build Folder

# Simulator issues
xcrun simctl erase all
```

#### Android Build Issues
```bash
# Gradle issues
cd android && ./gradlew clean

# Build cache issues
cd android && ./gradlew cleanBuildCache

# SDK issues
# Check Android SDK installation
# Verify ANDROID_HOME environment variable
```

### Performance Optimization
```bash
# Enable Hermes engine
# Set enableHermes: true in android/app/build.gradle

# Enable ProGuard
# Set minifyEnabled: true for release builds

# Bundle optimization
# Use react-native-bundle-visualizer to analyze bundle size
```

This comprehensive deployment guide ensures reliable, secure, and efficient deployment of the OLX Classifieds App to both iOS and Android platforms while maintaining enterprise-grade standards.
