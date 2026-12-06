import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fa from "./fa.json";
import en from "./en.json";

i18n.use(initReactI18next).init({
  resources: {
    fa: {
      translation: fa,
    },
    en: {
      translation: en,
    },
  },

  lng: "fa",

  fallbackLng: "fa",

  interpolation: {
    escapeValue: false,
  },
});

const updateDirection = (language: string) => {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
};

updateDirection(i18n.language);

i18n.on("languageChanged", updateDirection);

export default i18n;