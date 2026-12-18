import { configureStore } from "@reduxjs/toolkit";
import { api } from "./services/api";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },

  // Add the api file here
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(),

  devTools: true,
});
