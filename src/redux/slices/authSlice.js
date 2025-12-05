import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Helper function to safely get user from localStorage
const getStoredUser = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    // Try to parse as JSON
    const user = JSON.parse(userStr);
    
    // Validate it's an object
    if (user && typeof user === 'object') {
      return user;
    }
    
    // If it's a plain string, convert to user object
    if (typeof userStr === 'string' && userStr.trim() !== '') {
      console.warn('Found plain string user in localStorage, converting to object');
      return { name: userStr };
    }
    
    return null;
  } catch (error) {
    console.error('Error parsing user from localStorage:', error);
    
    // If it's a plain string that can't be parsed as JSON
    const userStr = localStorage.getItem('user');
    if (typeof userStr === 'string' && userStr.trim() !== '') {
      console.warn('Converting plain string user to object:', userStr);
      return { name: userStr };
    }
    
    return null;
  }
};

// Async Thunks
export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register', userData);
      
      // Make sure we're storing valid JSON
      const userToStore = {
        id: response.data.user.id || response.data.user._id,
        name: response.data.user.name,
        email: response.data.user.email,
        role: response.data.user.role || 'user'
      };
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userToStore));
      
      return {
        token: response.data.token,
        user: userToStore
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Registration failed');
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      
      // Make sure we're storing valid JSON
      const userToStore = {
        id: response.data.user.id || response.data.user._id,
        name: response.data.user.name,
        email: response.data.user.email,
        role: response.data.user.role || 'user'
      };
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userToStore));
      
      return {
        token: response.data.token,
        user: userToStore
      };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await api.get('/auth/logout');
    } catch (error) {
      // Continue with logout even if API call fails
      console.warn('Logout API call failed, clearing local storage anyway');
    } finally {
      // Always clear localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    }
  }
);

export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/auth/me');
      
      // Update localStorage with fresh user data
      const userToStore = {
        id: response.data.user._id || response.data.user.id,
        name: response.data.user.name,
        email: response.data.user.email,
        role: response.data.user.role || 'user',
        ...response.data.user
      };
      
      localStorage.setItem('user', JSON.stringify(userToStore));
      
      return userToStore;
    } catch (error) {
      // Clear invalid data on error
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return rejectWithValue(error.response?.data?.message || 'Failed to get user');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: getStoredUser(), // Use the safe helper function
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    // Add a new action to fix invalid data
    fixUserData: (state) => {
      try {
        const userStr = localStorage.getItem('user');
        if (userStr && typeof userStr === 'string') {
          // If it's a plain string, convert it
          if (!userStr.startsWith('{')) {
            const fixedUser = { name: userStr };
            localStorage.setItem('user', JSON.stringify(fixedUser));
            state.user = fixedUser;
          }
        }
      } catch (error) {
        console.error('Error fixing user data:', error);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })
      // Get Current User
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError, fixUserData } = authSlice.actions;
export default authSlice.reducer;