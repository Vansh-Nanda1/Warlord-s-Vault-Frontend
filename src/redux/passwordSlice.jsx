import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { loginResetPasswordAPI } from '../Apis/apiHandlers';
import { Endpoints } from '../constant/apiEndPoints';

// Initial state
const initialState = {
    isLoading: false,
    error: null,
};

// Thunk to reset or update password
export const loginResetPassword = createAsyncThunk(
    Endpoints.loginresetpassword,
    async ({ payload, token }, { rejectWithValue }) => {
        try {
            const response = await loginResetPasswordAPI(payload, token);
            toast.success(response.message);
            // return response.data;  // Adjust this based on actual API response
            return response;
        } catch (error) {
            toast.error(error.message);
            // return rejectWithValue(error.response?.data?.message || "Failed to update password");
            return error;
        }
    }
);

// Password slice
const passwordSlice = createSlice({
    name: 'password',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginResetPassword.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginResetPassword.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(loginResetPassword.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export default passwordSlice.reducer;
