import React from 'react';
import { getPlatformStack } from './StackNavigator';
import { RootStackParamList } from './types';
import AuthStack from './AuthStack';
import BottomTabNavigator from './BottomTabNavigator';

const Stack = getPlatformStack();

const RootStack = () => {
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
