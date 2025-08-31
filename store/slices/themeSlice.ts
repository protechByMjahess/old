import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ThemeMode, lightTheme, darkTheme, ThemeColors } from '../../helpers/themes';

interface ThemeState {
  mode: ThemeMode;
  colors: ThemeColors;
}

const initialState: ThemeState = {
  mode: 'light',
  colors: lightTheme,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      state.colors = state.mode === 'light' ? lightTheme : darkTheme;
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      state.colors = action.payload === 'light' ? lightTheme : darkTheme;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;

// Selectors
export const selectThemeMode = (state: { theme: ThemeState }) => state.theme.mode;
export const selectThemeColors = (state: { theme: ThemeState }) => state.theme.colors;
export const selectIsDarkMode = (state: { theme: ThemeState }) => state.theme.mode === 'dark';
