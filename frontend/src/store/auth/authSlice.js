import { createSlice } from "@reduxjs/toolkit";

const TOKEN_KEY = "bocatos_token";

const authSlice = createSlice({
  name: "auth",
  // Se lee de localStorage para no perder la sesión al recargar la página
  initialState: { token: localStorage.getItem(TOKEN_KEY) },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    logout: (state) => {
      state.token = null;
    },
  },
});

// Guarda o borra el token cuando cambia en el estado
export const saveToken = (token) => {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
};

export const { setToken, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
