import i18n from 'i18next';
import { initReactI18next } from 'react-i18next'; 
import LanguageDetector from 'i18next-browser-languagedetector'; // автоматичне визначення мови користувача
import enRes from './locales/en.json';
import uaRes from './locales/ua.json';

export default i18n
    .use(LanguageDetector)
    .use( initReactI18next)
    .init({
        resources: {
            en: { translation: enRes },
            ua: { translation: uaRes }
        },
        fallbackLng: 'en', 
        interpolation: { escapeValue: false } // щоб React не екранізував HTML-теги у перекладах
    });