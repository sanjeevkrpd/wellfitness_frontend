import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// Async Thunks
export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/profile', userData);
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);

export const updateHealthMetrics = createAsyncThunk(
  'user/updateHealthMetrics',
  async (metrics, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/health-metrics', metrics);
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update health metrics');
    }
  }
);

export const updateDietaryPreferences = createAsyncThunk(
  'user/updateDietaryPreferences',
  async (preferences, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/dietary-preferences', { dietaryPreferences: preferences });
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update dietary preferences');
    }
  }
);

export const updateHealthGoals = createAsyncThunk(
  'user/updateHealthGoals',
  async (goals, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/health-goals', { healthGoals: goals });
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update health goals');
    }
  }
);

export const getUserStats = createAsyncThunk(
  'user/getStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/users/stats');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get user stats');
    }
  }
);

export const uploadProfilePicture = createAsyncThunk(
  'user/uploadProfilePicture',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/users/upload-profile-picture', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data.user;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload profile picture');
    }
  }
);

export const changePassword = createAsyncThunk(
  'user/changePassword',
  async (passwordData, { rejectWithValue }) => {
    try {
      const response = await api.put('/users/change-password', passwordData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to change password');
    }
  }
);

export const deleteAccount = createAsyncThunk(
  'user/deleteAccount',
  async (_, { rejectWithValue }) => {
    try {
      await api.delete('/users/account');
      return null;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete account');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    stats: {
      consultationCount: 0,
      goalCount: 0,
      completedGoals: 0,
      contentRead: 0,
      streakDays: 0,
      lastActive: null,
    },
    isLoading: false,
    error: null,
    successMessage: null,
    isUpdating: false,
  },
  reducers: {
    clearUserMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
    setUserProfile: (state, action) => {
      state.profile = action.payload;
    },
    updateLocalProfile: (state, action) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Update User Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.profile = action.payload;
        state.successMessage = 'Profile updated successfully';
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Update Health Metrics
      .addCase(updateHealthMetrics.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateHealthMetrics.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
        state.successMessage = 'Health metrics updated successfully';
      })
      .addCase(updateHealthMetrics.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      })
      
      // Update Dietary Preferences
      .addCase(updateDietaryPreferences.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateDietaryPreferences.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
        state.successMessage = 'Dietary preferences updated successfully';
      })
      .addCase(updateDietaryPreferences.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      })
      
      // Update Health Goals
      .addCase(updateHealthGoals.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateHealthGoals.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
        state.successMessage = 'Health goals updated successfully';
      })
      .addCase(updateHealthGoals.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      })
      
      // Get User Stats
      .addCase(getUserStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getUserStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload;
      })
      .addCase(getUserStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Upload Profile Picture
      .addCase(uploadProfilePicture.pending, (state) => {
        state.isUpdating = true;
      })
      .addCase(uploadProfilePicture.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
        state.successMessage = 'Profile picture updated successfully';
      })
      .addCase(uploadProfilePicture.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      })
      
      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.isUpdating = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isUpdating = false;
        state.successMessage = 'Password changed successfully';
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      })
      
      // Delete Account
      .addCase(deleteAccount.pending, (state) => {
        state.isUpdating = true;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.isUpdating = false;
        state.profile = null;
        state.stats = {
          consultationCount: 0,
          goalCount: 0,
          completedGoals: 0,
          contentRead: 0,
          streakDays: 0,
          lastActive: null,
        };
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload;
      });
  },
});

export const { clearUserMessages, setUserProfile, updateLocalProfile } = userSlice.actions;
export default userSlice.reducer;