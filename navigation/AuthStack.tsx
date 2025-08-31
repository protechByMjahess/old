import React from 'react';
import { getPlatformStack } from './StackNavigator';
import { AuthStackParamList } from './types';
import LoginScreen from '../screens/auth/LoginScreen';

const Stack = getPlatformStack();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="LoginScreen" 
        component={LoginScreen}
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;
