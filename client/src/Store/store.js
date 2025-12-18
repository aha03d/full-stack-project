import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../Features/UserSlice";
import cartReducer from "../Features/CartSlice";
import plantReducer from "../Features/plantSlice";
import orderReducer from "../Features/OrderSlice"; 

export const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    plants: plantReducer,
    orders: orderReducer, 
  },
});
