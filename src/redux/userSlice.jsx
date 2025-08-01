// src/redux/slices/userSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { Endpoints } from '../constant/apiEndPoints';
import { Login,Register } from '../Apis/apiHandlers';

const storedUser = localStorage.getItem('user')
  ? JSON.parse(localStorage.getItem('user'))
  : null;

const initialState = {
  user: storedUser || {},  // Ensuring user is at least an empty object
  isAuthenticated: storedUser ? true : false,
  isLoading: false,
  error: null,
};


// Async Thunk for User Login

export const loginUser = createAsyncThunk(
  Endpoints.LogIn,
  async (data, { rejectWithValue }) => {
    try {
      const response = await Login(data)
      // console.log(response,"res")
      localStorage.setItem("token",response.acess_token)
      localStorage.setItem("loginTimestamp", Date.now().toString())
      return response;
    } catch (error) {
      // toast.error(error.message || 'Something went wrong!');
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  Endpoints.Register,
  async (data, { rejectWithValue }) => {
    try {
      const response = await Register(data)
      // console.log("Register ",response)
      return response; // Returning user data
    } catch (error) {
      // toast.error(error.message || 'Something went wrong!');
      return rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // logoutUser(state) {
    //   state.user = null;
    //   state.isAuthenticated = false;
    //   localStorage.removeItem('user');  // Remove user data
    //   localStorage.removeItem('token'); // Remove token
    //   toast.info('Logged out successfully');
    // },
    logoutUser(state) {
      state.user = {};  
      state.isAuthenticated = false;
      localStorage.removeItem('user');  
      localStorage.removeItem('token'); 
      toast.info('Logged out successfully');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;

        // ✅ Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(action.payload.message));
        // localStorage.setItem('token', action.payload.token);

        toast.success('Login successful!');
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = false;
        state.isLoading = false;

        // ✅ Store user data in localStorage
        // localStorage.setItem('user', JSON.stringify(action.payload));
        // localStorage.setItem('token', action.payload.token);

        // toast.success('OTP send successful!');
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});


// Actions and Reducer Export
export const { logoutUser } = userSlice.actions;
export default userSlice.reducer;
