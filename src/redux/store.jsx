import { combineReducers, configureStore } from "@reduxjs/toolkit";
import cartSlice from "./cartSlice";
import wishlistSlice from "./wishlistSlice";
import profileSlice from "./ProfileSlice";
import userSlice from "./userSlice";




const rootReducer = combineReducers({
  cart: cartSlice,
    wishlist: wishlistSlice,
    profile: profileSlice,
    user: userSlice,
});


export const store = configureStore({
  reducer: rootReducer,    
  middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
          serializableCheck: {
              ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
          },
      }),
});