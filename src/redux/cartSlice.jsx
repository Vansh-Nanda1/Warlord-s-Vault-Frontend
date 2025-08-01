import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { addtocart, getAllCart, removetocart } from "../Apis/apiHandlers";
import { Endpoints } from "../constant/apiEndPoints";

// Thunk for adding a product to the cart
export const addtoCartAPI = createAsyncThunk(
  Endpoints.addtocart,
  async (product, { rejectWithValue, dispatch }) => {
    try {
      const token = localStorage.getItem("token"); // Fetch token here directly
      if (!token) throw new Error("No token found");
      const response = await addtocart(product, token); // Pass token to addtocart
      // After adding, fetch updated cart (pass token here if needed)
      dispatch(getCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);


export const getCart = createAsyncThunk(
  Endpoints.getcart,
  async (_, { rejectWithValue }) => {
      try {
          const token = localStorage.getItem("token");  // Get the token directly here
          // console.log(token)
          if (!token) throw new Error("No token found");

          const response = await getAllCart(token);     // Pass token here
          return response; 
      } catch (error) {
          return rejectWithValue(error.response?.data || error.message || "Something went wrong");
      }
  }
);

export const removeFromCartAPI = createAsyncThunk(
  "cart/removeItem",
  async ({ id, type }, { rejectWithValue, dispatch }) => {
      try {
          const token = localStorage.getItem("token"); // Fetch token directly at runtime

          if (!token) throw new Error("No token found");

          const response = await removetocart(id, type, token);  // Pass token to API handler

          if (response.data.success) {
              // Fetch updated cart and update Redux state
              dispatch(getCart());
              return response.data.cart; // Return updated cart data
          } else {
              return rejectWithValue("Failed to remove item");
          }
      } catch (error) {
          return rejectWithValue(error.response?.data || error.message || "Something went wrong");
      }
  }
);






// Cart Slice
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: [], // Assuming the cart is an array
    status: "idle",
    error: null,
  },
  reducers: {
    // Define synchronous reducers if needed
  },
  extraReducers: (builder) => {
    builder
      // Handle addtoCartAPI
      .addCase(addtoCartAPI.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addtoCartAPI.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(addtoCartAPI.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Handle getCart
      .addCase(getCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload.cart || []; // Assuming API returns cart in `cart` key
      })
      .addCase(getCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(removeFromCartAPI.fulfilled, (state, action) => {
        // console.log("Cart before removing:", state.cart);
        // console.log("Payload:", action.payload);
    
        state.status = "succeeded";
        if (Array.isArray(state.cart)) {
            state.cart = state.cart.filter((item) => item.id !== action.payload); 
        } else {
            console.error("Cart is not an array!", state.cart);
            state.cart = []; // Reset to an empty array to avoid further errors
        }
    })
    
  },
});

export default cartSlice.reducer;
