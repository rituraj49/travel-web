import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";

const savedLanguage = localStorage.getItem('language') || 'en';

i18n
    .use(HttpBackend)
    .use(initReactI18next)
    .init({
        lng: savedLanguage,
        fallbackLng: "en",
        supportedLngs: ["en", "es", "fr", "de", "ar", "hi", "pa"],
        interpolation: {
            escapeValue: false
        },
        backend: {
            loadPath: "/locales/{{lng}}/translation.json"
        }
    });

// Handle RTL for Arabic
i18n.on('languageChanged', (lng) => {
    const dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lng;
});

// Set initial direction
const initialDir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
document.documentElement.dir = initialDir;
document.documentElement.lang = savedLanguage;

export default i18n;