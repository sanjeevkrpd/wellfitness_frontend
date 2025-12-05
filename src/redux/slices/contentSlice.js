import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchContent = createAsyncThunk(
  'content/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get('/content', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch content');
    }
  }
);

export const fetchFeaturedContent = createAsyncThunk(
  'content/fetchFeatured',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/content/featured');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch featured content');
    }
  }
);

export const fetchContentById = createAsyncThunk(
  'content/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/content/${id}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch content');
    }
  }
);

export const likeContent = createAsyncThunk(
  'content/like',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.post(`/content/${id}/like`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to like content');
    }
  }
);

const contentSlice = createSlice({
  name: 'content',
  initialState: {
    content: [],
    featuredContent: [],
    currentContent: null,
    total: 0,
    pages: 1,
    currentPage: 1,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentContent: (state) => {
      state.currentContent = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchContent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.content = action.payload.data;
        state.total = action.payload.total;
        state.pages = action.payload.pages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(fetchContent.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchFeaturedContent.fulfilled, (state, action) => {
        state.featuredContent = action.payload;
      })
      .addCase(fetchContentById.fulfilled, (state, action) => {
        state.currentContent = action.payload;
      })
      .addCase(likeContent.fulfilled, (state, action) => {
        const index = state.content.findIndex(item => item._id === action.payload._id);
        if (index !== -1) {
          state.content[index] = action.payload;
        }
        if (state.currentContent && state.currentContent._id === action.payload._id) {
          state.currentContent = action.payload;
        }
      });
  },
});

export const { clearCurrentContent } = contentSlice.actions;
export default contentSlice.reducer;