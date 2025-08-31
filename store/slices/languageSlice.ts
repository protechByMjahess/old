import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SupportedLanguage } from '../../i18n/config';

interface LanguageState {
  currentLanguage: SupportedLanguage;
  isLoading: boolean;
  error: string | null;
}

const initialState: LanguageState = {
  currentLanguage: 'en',
  isLoading: false,
  error: null,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      try {
        state.currentLanguage = action.payload;
        state.error = null;
      } catch (error) {
        state.error = 'Failed to set language';
        console.error('Error setting language:', error);
      }
    },
    setLanguageLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setLanguageError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearLanguageError: (state) => {
      state.error = null;
    },
  },
});

export const { 
  setLanguage, 
  setLanguageLoading, 
  setLanguageError, 
  clearLanguageError 
} = languageSlice.actions;

export default languageSlice.reducer;

// Selectors
export const selectCurrentLanguage = (state: { language: LanguageState }) => state.language.currentLanguage;
export const selectLanguageLoading = (state: { language: LanguageState }) => state.language.isLoading;
export const selectLanguageError = (state: { language: LanguageState }) => state.language.error;
