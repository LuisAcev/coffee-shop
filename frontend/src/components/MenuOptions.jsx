import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";

const REPO_URL = "https://github.com/LuisAcev/coffee-shop";

// Opciones del menú lateral: cambio de idioma y enlace al repositorio
export const MenuOptions = ({ open }) => {
  const { t, i18n } = useTranslation();
  // El botón muestra el idioma al que se va a cambiar
  const nextLanguage = i18n.language === "es" ? "en" : "es";

  const options = [
    {
      id: "language",
      Icon: LanguageIcon,
      text: nextLanguage.toUpperCase(),
      label: t("options.changeLanguage"),
      props: { onClick: () => i18n.changeLanguage(nextLanguage) },
    },
    {
      id: "github",
      Icon: GitHubIcon,
      text: "GitHub",
      label: t("options.repository"),
      props: {
        component: "a",
        href: REPO_URL,
        target: "_blank",
        rel: "noopener noreferrer",
      },
    },
  ];

  return (
    <List>
      {options.map(({ id, Icon, text, label, props }) => (
        <ListItem key={id} disablePadding sx={{ display: "block" }}>
          <ListItemButton
            aria-label={label}
            title={label}
            sx={{
              minHeight: 48,
              px: 2.5,
              justifyContent: open ? "initial" : "center",
            }}
            {...props}
          >
            <ListItemIcon
              sx={{ minWidth: 0, justifyContent: "center", mr: open ? 3 : "auto" }}
            >
              <Icon />
            </ListItemIcon>
            <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};
