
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

const META_DESCRIPTION = {
  fa: "Pixelista — پورتفولیوی تیمی بوت‌کمپ فرانت‌اند؛ معرفی اعضا، پروژه‌ها و نوشته‌های بلاگ.",
  en: "Pixelista — a front-end bootcamp team portfolio: members, projects, and blog posts.",
} as const;

const updateDocumentLanguage = (language: string) => {
  const resolvedLanguage = language === "en" ? "en" : "fa";

  document.documentElement.lang = resolvedLanguage;
  document.documentElement.dir = resolvedLanguage === "fa" ? "rtl" : "ltr";

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", META_DESCRIPTION[resolvedLanguage]);
  }
};

const initialLanguage = getSavedLanguage();

updateDocumentLanguage(initialLanguage);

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
  updateDocumentLanguage(language);

  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Language switching still works when storage is unavailable.
  }
});

export default i18n;
