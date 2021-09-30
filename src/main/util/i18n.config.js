import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { de } from "../languages/export";
import { en } from "../languages/export";

const resources = {
  en: {
    translation: en,
  },
  de: {
    translation: de,
  },
};

i18n.use(initReactI18next).init({
  resources,
  fallbackLng: "en",
  lng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
