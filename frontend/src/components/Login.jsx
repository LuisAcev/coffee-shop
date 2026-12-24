import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../store/auth/authEndPoint";
import { setToken } from "../store/auth/authSlice";

export const Login = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [login, { isLoading, error }] = useLoginMutation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = ({ target }) =>
    setForm({ ...form, [target.name]: target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { data } = await login(form);
    if (data) dispatch(setToken(data.token));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 380,
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Box
          component="img"
          src="/logo.jpg"
          alt="Bocatos Cafetería"
          sx={{ height: 110, alignSelf: "center" }}
        />
        <TextField
          name="username"
          label={t("login.username")}
          value={form.username}
          onChange={handleChange}
          autoComplete="username"
          autoFocus
          required
        />
        <TextField
          name="password"
          type={showPassword ? "text" : "password"}
          label={t("login.password")}
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
          required
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    edge="end"
                    aria-label={t(
                      showPassword ? "login.hidePassword" : "login.showPassword",
                    )}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ?  <VisibilityIcon /> : <VisibilityOffIcon /> }
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        {error && (
          <Alert severity="error">
            {t(error.status === 401 ? "login.invalid" : "login.error")}
          </Alert>
        )}
        <Button type="submit" variant="contained" size="large" disabled={isLoading}>
          {t("login.submit")}
        </Button>
      </Paper>
    </Box>
  );
};
