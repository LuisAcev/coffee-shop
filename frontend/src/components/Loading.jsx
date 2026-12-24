import { Box, CircularProgress, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export const Loading = () => {
  const { t } = useTranslation();

  return (
    <Box
      role="status"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        minHeight: "60vh",
      }}
    >
      {/* "primary" es el naranja definido en theme.js */}
      <CircularProgress color="primary" size={56} aria-hidden />
      <Typography color="text.primary">{t("common.loading")}</Typography>
    </Box>
  );
};
