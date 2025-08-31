import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './index';
import { 
  selectIsLoggedIn, 
  selectAuthLoading, 
  selectAuthError, 
  selectUser,
  loginUser, 
  logoutUser, 
  checkAuthStatus,
  setLoggedIn,
  setUser,
  clearError 
} from '../slices/authSlice';
import SecureStoreService from '../../services/secureStore';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(selectIsLoggedIn);
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const user = useAppSelector(selectUser);

  // Check authentication status on mount
  useEffect(() => {
    checkStoredAuthStatus();
  }, []);

  // Check stored authentication status
  const checkStoredAuthStatus = useCallback(async () => {
    try {
      const storedAuthStatus = await SecureStoreService.getAuthStatus();
      const storedUserData = await SecureStoreService.getUserData();
      
      if (storedAuthStatus === true && storedUserData) {
        dispatch(setLoggedIn(true));
        dispatch(setUser(storedUserData));
      } else {
        dispatch(setLoggedIn(false));
        dispatch(setUser(null));
      }
    } catch (error) {
      console.error('Failed to check stored auth status:', error);
      dispatch(setLoggedIn(false));
      dispatch(setUser(null));
    }
  }, [dispatch]);

  // Login function
  const login = useCallback(async (username: string, password: string) => {
    try {
      const result = await dispatch(loginUser({ username, password })).unwrap();
      
      // Store authentication data securely
      await SecureStoreService.setAuthStatus(true);
      await SecureStoreService.setUserData(result);
      await SecureStoreService.setAuthToken(`token_${Date.now()}`);
      
      return result;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }, [dispatch]);

  // Logout function
  const logout = useCallback(async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      
      // Clear stored authentication data
      await SecureStoreService.clearAuthData();
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }, [dispatch]);

  // Clear error
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Check if user is authenticated
  const isAuthenticated = useCallback(() => {
    return isLoggedIn && user !== null;
  }, [isLoggedIn, user]);

  return {
    // State
    isLoggedIn,
    isLoading,
    error,
    user,
    
    // Actions
    login,
    logout,
    clearAuthError,
    checkStoredAuthStatus,
    
    // Computed
    isAuthenticated: isAuthenticated(),
  };
};
