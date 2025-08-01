
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Endpoints } from "../constant/apiEndPoints";
import { addtowishlist, clearwishlist, getallWishlist, removewishlist } from "../Apis/apiHandlers";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Thunk for adding a product to the wishlist
export const addToWishlist = createAsyncThunk(
  Endpoints.addtowishlist,
  async (product, { rejectWithValue, dispatch }) => {
      try {
          const token = localStorage.getItem("token");  // Get token at runtime
          if (!token) throw new Error("Token not found");

          await addtowishlist({ productId: product._id }, token);  // Pass token to API handler
          dispatch(getWishlist()); 
          return product; 
      } catch (error) {
          return rejectWithValue(error.response?.data || "Something went wrong");
      }
  }
);

// Thunk for fetching the wishlist
export const getWishlist = createAsyncThunk(
  Endpoints.getallwishlist,
  async (_, { rejectWithValue }) => {
      try {
          const token = localStorage.getItem("token");  // Get token at runtime
          if (!token) throw new Error("Token not found");

          const response = await getallWishlist(token);  // Pass token to API handler
          return response; 
      } catch (error) {
          return rejectWithValue(error.response?.data || "Something went wrong");
      }
  }
);


// Thunk for removing a product from the wishlist
export const removeFromWishlist = createAsyncThunk(
  Endpoints.removewishlist,
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const token = localStorage.getItem("token");  // Get token dynamically
      if (!token) throw new Error("Token not found");

      await removewishlist(id, token);  // Pass token to API call
      dispatch(getWishlist()); // Fetch updated wishlist
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);


export const clearWishlist = createAsyncThunk(
  Endpoints.clearwishlist,
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token not found");

      await clearwishlist(token);  // Use the updated clearwishlist API that accepts token
      toast.success("Wishlist cleared successfully!");

      dispatch(getWishlist());  // Refresh the wishlist to empty it
      return true;  // Optional success flag
    } catch (error) {
      toast.error("Failed to clear wishlist");
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);


// Wishlist Slice
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    wishlist: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Handle addToWishlist
      .addCase(addToWishlist.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addToWishlist.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Handle getWishlist
      .addCase(getWishlist.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getWishlist.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.wishlist = action.payload.data.products || [];
      })
      .addCase(getWishlist.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Handle removeFromWishlist
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.wishlist = state.wishlist.filter(
          (item) => item.productId._id !== action.payload
        );

        if (state.wishlist.length === 0) {
          state.wishlist = [];
        }
      })

      // Handle clearWishlist
      .addCase(clearWishlist.pending, (state) => {
        state.status = "loading";
      })
      .addCase(clearWishlist.fulfilled, (state) => {
        state.status = "succeeded";
        state.wishlist = [];  // Clear the wishlist state on success
      })
      .addCase(clearWishlist.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default wishlistSlice.reducer;
