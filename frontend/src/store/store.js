import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./auth/authEndPoint";
import { authReducer, saveToken } from "./auth/authSlice";
import { productsApi } from "./productsEndoPoint/productsEndPoint";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, productsApi.middleware),
});

let currentToken = store.getState().auth.token;

store.subscribe(() => {
  const { token } = store.getState().auth;
  if (token === currentToken) return;

  currentToken = token;
  saveToken(token);
  // Al cerrar sesión se borran los datos que quedaron en memoria
  if (!token) store.dispatch(productsApi.util.resetApiState());
});
