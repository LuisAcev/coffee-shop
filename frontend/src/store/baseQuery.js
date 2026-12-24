import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "./auth/authSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL_BASE,
  // Agrega el token a todas las peticiones
  prepareHeaders: (headers, { getState }) => {
    const { token } = getState().auth;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

// Si el token falta o expiró (401), cierra la sesión y vuelve al login
export const baseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401) api.dispatch(logout());
  return result;
};
