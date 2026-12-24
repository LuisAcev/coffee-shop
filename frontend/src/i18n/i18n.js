import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en/en.js";
import es from "./es/es.js";

const LANGUAGE_KEY = "bocatos_language";

// Recuerda el idioma elegido al recargar la página
i18n.on("languageChanged", (language) => {
  localStorage.setItem(LANGUAGE_KEY, language);
  document.documentElement.lang = language;
});

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
    lng: localStorage.getItem(LANGUAGE_KEY) || "es",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, 
    },
  });

export default i18n;
