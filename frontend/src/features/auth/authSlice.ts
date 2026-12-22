import type { AuthState } from "@/types/AuthState";
import type { User } from "@/types/User";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

const authSlice = createSlice({
  name: "Auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
    },

    finishInitialization(state) {
      state.isLoading = false;
    },
  },
});

export const { setCredentials, logout, finishInitialization } =
  authSlice.actions;

export default authSlice.reducer;
