import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchConsultations = createAsyncThunk(
  'consultations/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/consultations');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch consultations');
    }
  }
);

export const bookConsultation = createAsyncThunk(
  'consultations/book',
  async (consultationData, { rejectWithValue }) => {
    try {
      const response = await api.post('/consultations', consultationData);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to book consultation');
    }
  }
);

export const updateConsultation = createAsyncThunk(
  'consultations/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/consultations/${id}`, data);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update consultation');
    }
  }
);

export const cancelConsultation = createAsyncThunk(
  'consultations/cancel',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/consultations/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel consultation');
    }
  }
);

export const fetchAvailableSlots = createAsyncThunk(
  'consultations/fetchSlots',
  async ({ dietician, date }, { rejectWithValue }) => {
    try {
      const response = await api.get('/consultations/slots/available', {
        params: { dietician, date }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch slots');
    }
  }
);

const consultationSlice = createSlice({
  name: 'consultations',
  initialState: {
    consultations: [],
    availableSlots: [],
    isLoading: false,
    error: null,
    bookingSuccess: false,
  },
  reducers: {
    clearBookingSuccess: (state) => {
      state.bookingSuccess = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch consultations
      .addCase(fetchConsultations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchConsultations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.consultations = action.payload;
      })
      .addCase(fetchConsultations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Book consultation
      .addCase(bookConsultation.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.bookingSuccess = false;
      })
      .addCase(bookConsultation.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookingSuccess = true;
        state.consultations.push(action.payload);
      })
      .addCase(bookConsultation.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Cancel consultation
      .addCase(cancelConsultation.fulfilled, (state, action) => {
        state.consultations = state.consultations.filter(
          consultation => consultation._id !== action.payload
        );
      })
      // Fetch available slots
      .addCase(fetchAvailableSlots.fulfilled, (state, action) => {
        state.availableSlots = action.payload.availableSlots;
      });
  },
});

export const { clearBookingSuccess, clearError } = consultationSlice.actions;
export default consultationSlice.reducer;