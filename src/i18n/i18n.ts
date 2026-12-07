
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fa from "./fa.json";
import en from "./en.json";

const LANGUAGE_STORAGE_KEY = "pixelista:language";

const getSavedLanguage = (): "fa" | "en" => {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return savedLanguage === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
};

const updateDirection = (language: string) => {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
};

const initialLanguage = getSavedLanguage();

updateDirection(initialLanguage);

i18n.use(initReactI18next).init({
  resources: {
    fa: {
      translation: fa,
    },
    en: {
      translation: en,
    },
  },

  lng: initialLanguage,

  fallbackLng: "fa",

  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (language) => {
  updateDirection(language);

  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Language switching still works when storage is unavailable.
  }
});

export default i18n;
