import { useAppSelector, useAppDispatch } from './index';
import { selectThemeMode, selectThemeColors, selectIsDarkMode, toggleTheme, setTheme } from '../slices/themeSlice';
import { ThemeMode } from '../../helpers/themes';

export const useTheme = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);
  const colors = useAppSelector(selectThemeColors);
  const isDarkMode = useAppSelector(selectIsDarkMode);

  const toggleThemeMode = () => {
    try {
      dispatch(toggleTheme());
    } catch (error) {
      console.error('Error toggling theme:', error);
    }
  };

  const changeTheme = (newTheme: ThemeMode) => {
    try {
      dispatch(setTheme(newTheme));
    } catch (error) {
      console.error('Error changing theme:', error);
    }
  };

  return {
    mode,
    colors,
    isDarkMode,
    toggleTheme: toggleThemeMode,
    setTheme: changeTheme,
  };
};
