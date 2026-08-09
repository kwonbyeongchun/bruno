import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEn from './translation/en.json';
import translationKo from './translation/ko.json';

const resources = {
  en: {
    translation: translationEn
  },
  ko: {
    translation: translationKo
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: 'en', // Default language; the saved preference is applied at startup via changeLanguage. "cimode" can be used to debug / show translation placeholder
    fallbackLng: 'en', // Fall back to English for any key missing in the active language

    ns: 'translation', // Use translation as the default Namespace that will be loaded by default

    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
