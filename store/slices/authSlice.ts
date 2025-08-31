import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

export interface AuthState {
  isLoggedIn: boolean;
  isLoading: boolean;
  error: string | null;
  user: {
    username: string;
  } | null;
}

const initialState: AuthState = {
  isLoggedIn: false,
  isLoading: false,
  error: null,
  user: null,
};

// Simulate realistic authentication API call
const simulateAuthApiCall = async (operation: 'login' | 'logout' | 'check') => {
  // Simulate network latency with realistic variance
  let minDelay, maxDelay;
  if (operation === 'login') {
    // Login takes longer due to authentication processing
    minDelay = 1200;
    maxDelay = 2800;
  } else if (operation === 'logout') {
    // Logout is faster
    minDelay = 300;
    maxDelay = 800;
  } else {
    // Auth check is fastest
    minDelay = 200;
    maxDelay = 600;
  }
  
  const delay = Math.random() * (maxDelay - minDelay) + minDelay;
  
  // Simulate occasional network issues (4% chance for auth operations)
  if (Math.random() < 0.04) {
    throw new Error('NETWORK_ERROR');
  }
  
  // Simulate server processing time
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Simulate occasional server errors (2% chance - auth is critical)
  if (Math.random() < 0.02) {
    throw new Error('SERVER_ERROR');
  }
  
  // Simulate rate limiting for login attempts (1% chance)
  if (operation === 'login' && Math.random() < 0.01) {
    throw new Error('RATE_LIMIT_ERROR');
  }
  
  return { success: true, delay };
};

// Async thunk for login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      // Simulate realistic API call
      await simulateAuthApiCall('login');
      
      // Check credentials
      if (credentials.username === 'olx_usr1' && credentials.password === 'olx_pass') {
        return {
          username: credentials.username,
        };
      } else {
        throw new Error('INVALID_CREDENTIALS');
      }
    } catch (error) {
      if (error instanceof Error) {
        // Handle different error types
        switch (error.message) {
          case 'NETWORK_ERROR':
            return rejectWithValue('Network error. Please check your connection and try again.');
          case 'SERVER_ERROR':
            return rejectWithValue('Server error. Please try again later.');
          case 'RATE_LIMIT_ERROR':
            return rejectWithValue('Too many login attempts. Please wait a moment and try again.');
          case 'INVALID_CREDENTIALS':
            return rejectWithValue('Invalid username or password. Please try again.');
          default:
            return rejectWithValue(error.message);
        }
      }
      return rejectWithValue('Login failed. Please try again.');
    }
  }
);

// Async thunk for logout
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate realistic API call
      await simulateAuthApiCall('logout');
      return true;
    } catch (error) {
      if (error instanceof Error) {
        switch (error.message) {
          case 'NETWORK_ERROR':
            return rejectWithValue('Network error during logout. Please try again.');
          case 'SERVER_ERROR':
            return rejectWithValue('Server error during logout. Please try again.');
          default:
            return rejectWithValue(error.message);
        }
      }
      return rejectWithValue('Logout failed. Please try again.');
    }
  }
);

// Async thunk for checking auth status
export const checkAuthStatus = createAsyncThunk(
  'auth/checkAuthStatus',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate checking stored auth status
      await simulateAuthApiCall('check');
      return true;
    } catch (error) {
      if (error instanceof Error) {
        switch (error.message) {
          case 'NETWORK_ERROR':
            return rejectWithValue('Network error during auth check.');
          case 'SERVER_ERROR':
            return rejectWithValue('Server error during auth check.');
          default:
            return rejectWithValue(error.message);
        }
      }
      return rejectWithValue('Auth check failed.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoggedIn: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },
    setUser: (state, action: PayloadAction<{ username: string } | null>) => {
      state.user = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetAuth: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.error = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isLoggedIn = false;
        state.user = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Check auth status cases
      .addCase(checkAuthStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuthStatus.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.isLoading = false;
        state.isLoggedIn = false;
      });
  },
});

export const { setLoggedIn, setUser, clearError, resetAuth } = authSlice.actions;

// Selectors
export const selectIsLoggedIn = (state: { auth: AuthState }) => state.auth.isLoggedIn;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export const selectUser = (state: { auth: AuthState }) => state.auth.user;

export default authSlice.reducer;
