export type RootStackParamList = {
  AuthStack: undefined;
  BottomTabNavigator: undefined;
};

export type AuthStackParamList = {
  LoginScreen: undefined;
};

export type HomeStackTabParamList = {
  HomeScreen: undefined;
  SearchScreen: undefined;
  AdDetailsScreen: { adId: string };
};

export type SettingsTabParamList = {
  SettingsScreen: undefined;
};

export type BottomTabParamList = {
  HomeStackTab: undefined;
  SettingsTab: undefined;
};

// Extended types for cross-stack navigation
export type SettingsScreenNavigationProp = {
  navigate: (screen: 'AuthStack') => void;
  goBack: () => void;
};
