import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    plants: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const plant = action.payload;
      const exist = state.plants.find((p) => p._id === plant._id);

      if (exist) {
        exist.quantity += 1;
      } else {
        state.plants.push({ ...plant, quantity: 1 });
      }
    },

    decreaseQuantity: (state, action) => {
      const plant = state.plants.find((p) => p._id === action.payload);
      if (plant) {
        plant.quantity -= 1;
        if (plant.quantity <= 0) {
          state.plants = state.plants.filter((p) => p._id !== action.payload);
        }
      }
    },

    removeFromCart: (state, action) => {
      state.plants = state.plants.filter(
        (p) => p._id !== action.payload
      );
    },

    clearCart: (state) => {
      state.plants = [];
    },
  },
});

export const { addToCart, decreaseQuantity, removeFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
