export type RootStackParamList = {
  AuthStack: undefined;
  BottomTabNavigator: undefined;
};

export type AuthStackParamList = {
  LoginScreen: undefined;
};

export type HomeStackTabParamList = {
  HomeScreen: undefined;
  SearchScreen: { 
    initialQuery?: string;
    searchIn?: 'all' | 'category' | 'categories' | 'products';
    categoryId?: string;
    hideFilters?: boolean;
  } | undefined;
  AdDetailsScreen: { adId: string };
};

export type SettingsTabParamList = {
  SettingsScreen: undefined;
};

export type BottomTabParamList = {
  HomeStackTab: undefined;
  SettingsTab: undefined;
};

export type SettingsScreenNavigationProp = {
  navigate: (screen: 'AuthStack') => void;
  goBack: () => void;
};
