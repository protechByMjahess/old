import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { store } from './store/store';
import RootStack from './navigation/RootStack';

// Main App component with Redux Provider and Navigation
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootStack />
        <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>
  );
}
