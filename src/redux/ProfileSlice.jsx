
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { Endpoints } from '../constant/apiEndPoints';
import { Profile, updateProfileAPI } from '../Apis/apiHandlers';

// Initial State
const initialState = {
  user: null,
  isLoading: false,
  error: null,
};

// Fetch User Profile
export const getProfile = createAsyncThunk(
  Endpoints.Profile,
  async (_, { rejectWithValue }) => {
      try {
          const token = localStorage.getItem("token");
          if (!token) throw new Error("Token not found");

          const response = await Profile(token);
          return response.user;  // Assuming response.user exists
      } catch (error) {
          return rejectWithValue(error.message || "Failed to fetch profile");
      }
  }
);

// Update User Profile
export const updateProfile = createAsyncThunk(
  Endpoints.updateprofile,
  async ({ payload }, { rejectWithValue }) => {
      try {
        const token = localStorage.getItem("token");
          const response = await updateProfileAPI(payload, token);  // Pass token here
          toast.success('Profile updated successfully');
          return response.user;  // Assuming API response contains updated user object
      } catch (error) {
          // toast.error('Failed to update profile');
          return rejectWithValue(error.message);
      }
  }
);


// Profile Slice
const profileSlice = createSlice({
  name: 'profile',
  initialState,
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(getProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.user = action.payload;  // Update user state with new profile data
        state.isLoading = false;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default profileSlice.reducer;

