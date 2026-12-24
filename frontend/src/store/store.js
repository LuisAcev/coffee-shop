import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "./productsEndoPoint/productsEndPoint";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});