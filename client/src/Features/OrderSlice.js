import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (userId) => {
    const res = await axios.get(`${process.env.REACT_APP_SERVER_URL}/orders/${userId}`);
    return res.data;
  }
);


export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async ({ userId, items, total }) => {
    const res = await axios.post(`${process.env.REACT_APP_SERVER_URL}/orders`, {
      userId,
      items,
      total,
    });
    return res.data;
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      .addCase(createOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload); 
      });
  },
});

export default orderSlice.reducer;
