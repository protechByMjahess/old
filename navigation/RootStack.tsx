import React, { useEffect } from 'react';
import { getPlatformStack } from './StackNavigator';
import { RootStackParamList } from './types';
import AuthStack from './AuthStack';
import BottomTabNavigator from './BottomTabNavigator';
import { useAuth } from '../store/hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

const Stack = getPlatformStack();

const RootStack = () => {
  const { isLoggedIn, checkStoredAuthStatus } = useAuth();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  // Check authentication status on mount
  useEffect(() => {
    checkStoredAuthStatus();
  }, [checkStoredAuthStatus]);

  // Navigate based on authentication status
  useEffect(() => {
    if (isLoggedIn !== null) { // Only navigate when we have determined the auth status
      const targetRoute = isLoggedIn ? 'BottomTabNavigator' : 'AuthStack';
      navigation.navigate(targetRoute);
    }
  }, [isLoggedIn, navigation]);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen 
        name="AuthStack" 
        component={AuthStack}
        options={{
          animation: 'fade',
        }}
      />
      <Stack.Screen 
        name="BottomTabNavigator" 
        component={BottomTabNavigator}
        options={{
          animation: 'fade',
        }}
      />
    </Stack.Navigator>
  );
};

export default RootStack;
