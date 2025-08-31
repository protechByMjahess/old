import * as SecureStore from 'expo-secure-store';

// Keys for secure storage
const AUTH_KEYS = {
  IS_LOGGED_IN: 'auth_is_logged_in',
  USER_DATA: 'auth_user_data',
  AUTH_TOKEN: 'auth_token',
} as const;

/**
 * Secure Store Service - Proxy for expo-secure-store
 * Handles authentication data storage securely
 */
export class SecureStoreService {
  /**
   * Store a boolean value securely
   */
  static async setBoolean(key: string, value: boolean): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value.toString());
    } catch (error) {
      console.error(`Failed to store boolean value for key ${key}:`, error);
      throw new Error(`Failed to store value: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieve a boolean value securely
   */
  static async getBoolean(key: string): Promise<boolean | null> {
    try {
      const value = await SecureStore.getItemAsync(key);
      if (value === null) return null;
      return value === 'true';
    } catch (error) {
      console.error(`Failed to retrieve boolean value for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Store a string value securely
   */
  static async setString(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error(`Failed to store string value for key ${key}:`, error);
      throw new Error(`Failed to store value: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieve a string value securely
   */
  static async getString(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error(`Failed to retrieve string value for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Store an object value securely (as JSON string)
   */
  static async setObject<T>(key: string, value: T): Promise<void> {
    try {
      const jsonString = JSON.stringify(value);
      await SecureStore.setItemAsync(key, jsonString);
    } catch (error) {
      console.error(`Failed to store object value for key ${key}:`, error);
      throw new Error(`Failed to store value: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Retrieve an object value securely (from JSON string)
   */
  static async getObject<T>(key: string): Promise<T | null> {
    try {
      const jsonString = await SecureStore.getItemAsync(key);
      if (jsonString === null) return null;
      return JSON.parse(jsonString) as T;
    } catch (error) {
      console.error(`Failed to retrieve object value for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Delete a value securely
   */
  static async delete(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error(`Failed to delete value for key ${key}:`, error);
      throw new Error(`Failed to delete value: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Check if a key exists
   */
  static async hasKey(key: string): Promise<boolean> {
    try {
      const value = await SecureStore.getItemAsync(key);
      return value !== null;
    } catch (error) {
      console.error(`Failed to check if key exists ${key}:`, error);
      return false;
    }
  }

  /**
   * Clear all authentication data
   */
  static async clearAuthData(): Promise<void> {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(AUTH_KEYS.IS_LOGGED_IN),
        SecureStore.deleteItemAsync(AUTH_KEYS.USER_DATA),
        SecureStore.deleteItemAsync(AUTH_KEYS.AUTH_TOKEN),
      ]);
    } catch (error) {
      console.error('Failed to clear auth data:', error);
      throw new Error(`Failed to clear auth data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Authentication-specific methods
  static async setAuthStatus(isLoggedIn: boolean): Promise<void> {
    return this.setBoolean(AUTH_KEYS.IS_LOGGED_IN, isLoggedIn);
  }

  static async getAuthStatus(): Promise<boolean | null> {
    return this.getBoolean(AUTH_KEYS.IS_LOGGED_IN);
  }

  static async setUserData(userData: { username: string }): Promise<void> {
    return this.setObject(AUTH_KEYS.USER_DATA, userData);
  }

  static async getUserData(): Promise<{ username: string } | null> {
    return this.getObject<{ username: string }>(AUTH_KEYS.USER_DATA);
  }

  static async setAuthToken(token: string): Promise<void> {
    return this.setString(AUTH_KEYS.AUTH_TOKEN, token);
  }

  static async getAuthToken(): Promise<string | null> {
    return this.getString(AUTH_KEYS.AUTH_TOKEN);
  }
}

export default SecureStoreService;
