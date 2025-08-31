import React from 'react';
import { Platform } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';

// Create both navigators
const NativeStack = createNativeStackNavigator();
const Stack = createStackNavigator();

// Platform-specific stack navigator
export const getPlatformStack = () => {
  if (Platform.OS === 'android') {
    return NativeStack;
  } else {
    return Stack;
  }
};

// Export both for direct use if needed
export { NativeStack, Stack };
