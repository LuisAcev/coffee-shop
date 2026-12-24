import { createTheme } from "@mui/material/styles";

// Colores tomados del logo de Bocatos
export const theme = createTheme({
  palette: {
    // Texto oscuro sobre naranja: el blanco no contrasta lo suficiente
    primary: { main: "#FF8000", contrastText: "#2B2320" },
    secondary: { main: "#2B2320", contrastText: "#FFFFFF" },
    background: { default: "#FAF7F4", paper: "#FFFFFF" },
    text: { primary: "#2B2320" },
  },
  shape: { borderRadius: 8 },
  typography: {
    button: { textTransform: "none", fontWeight: 600 },
  },
});
