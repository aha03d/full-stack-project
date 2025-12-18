import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= REGISTER ================= */
// Async thunk for registering a new user
export const registerUser = createAsyncThunk(
  "user/register",
  async (userData, { rejectWithValue }) => {
    try {
      // Ensure every new user has a default role of "user" if not provided
      const dataToSend = { ...userData, role: userData.role || "user" };

      // Send POST request to backend API to register the user
      const res = await axios.post(
        `${process.env.REACT_APP_SERVER_URL}/register`,
        dataToSend
      );

      return res.data; // Return the user object from the response
    } catch (err) {
      // Handle errors and return a rejected value
      return rejectWithValue(
        err.response?.data?.message || "Registration failed"
      );
    }
  }
);

/* ================= LOGIN ================= */
// Async thunk for logging in an existing user
export const loginUser = createAsyncThunk(
  "user/login",
  async (userData, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_SERVER_URL}/login`,
        userData
      );
      return res.data; // Return the user object from the response
    } catch (err) {
      return rejectWithValue("Invalid email or password");
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,       // Stores the logged-in user object
    isLogin: false,   // Flag to check if user is logged in
    status: "idle",   // Status of async operations: idle, loading, success, failed
    error: null,      // Stores any error message
  },
  reducers: {
    logout: (state) => {
      // Reset user state on logout
      state.user = null;
      state.isLogin = false;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* REGISTER */
      .addCase(registerUser.pending, (state) => {
        state.status = "loading"; // Set status to loading while request is pending
        state.error = null;       // Clear previous errors
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "success"; // Set status to success when request is fulfilled
        state.user = action.payload; // Save the returned user object
        state.isLogin = true;         // Set login flag to true
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";  // Set status to failed if request is rejected
        state.error = action.payload; // Save the error message
      })

      /* LOGIN */
      .addCase(loginUser.pending, (state) => {
        state.status = "loading"; // Set status to loading while request is pending
        state.error = null;       // Clear previous errors
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "success";    // Set status to success when login is fulfilled
        state.user = action.payload; // Save the returned user object
        state.isLogin = true;        // Set login flag to true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";     // Set status to failed if login is rejected
        state.error = action.payload; // Save the error message
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
