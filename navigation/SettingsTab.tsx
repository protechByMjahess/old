import React from 'react';
import { getPlatformStack } from './StackNavigator';
import { SettingsTabParamList } from './types';
import SettingsScreen from '../screens/settings/SettingsScreen';

const Stack = getPlatformStack();

const SettingsTab = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen 
        name="SettingsScreen" 
        component={SettingsScreen}
        options={{
          animation: 'slide_from_right',
        }}
      />
    </Stack.Navigator>
  );
};

export default SettingsTab;
