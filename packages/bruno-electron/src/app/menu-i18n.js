const { getPreferences } = require('../store/preferences');

/**
 * Lightweight translations for the native application menu.
 *
 * The application menu is built in the Electron main process, which cannot use the
 * renderer's react-i18next instance. These strings mirror the renderer MENU keys and
 * are resolved from the language saved in preferences (display.language).
 */
const translations = {
  en: {
    COLLECTION: 'Collection',
    OPEN_COLLECTION: 'Open Collection',
    OPEN_RECENT: 'Open Recent',
    CLEAR_RECENT: 'Clear Recent',
    QUIT: 'Quit',
    FORCE_QUIT: 'Force Quit',
    EDIT: 'Edit',
    VIEW: 'View',
    ACTUAL_SIZE: 'Actual Size',
    ZOOM_IN: 'Zoom In',
    ZOOM_OUT: 'Zoom Out',
    ABOUT_BRUNO: 'About RestBee',
    DOCUMENTATION: 'Documentation'
  },
  ko: {
    COLLECTION: '컬렉션',
    OPEN_COLLECTION: '컬렉션 열기',
    OPEN_RECENT: '최근 항목 열기',
    CLEAR_RECENT: '최근 항목 지우기',
    QUIT: '종료',
    FORCE_QUIT: '강제 종료',
    EDIT: '편집',
    VIEW: '보기',
    ACTUAL_SIZE: '실제 크기',
    ZOOM_IN: '확대',
    ZOOM_OUT: '축소',
    ABOUT_BRUNO: 'RestBee 정보',
    DOCUMENTATION: '문서'
  }
};

const getMenuLanguage = () => {
  try {
    const language = getPreferences()?.display?.language;
    return translations[language] ? language : 'en';
  } catch (err) {
    return 'en';
  }
};

// Returns a translate function `t(key)` bound to the currently saved language,
// falling back to English for any missing key or language.
const getMenuTranslator = () => {
  const dict = translations[getMenuLanguage()] || translations.en;
  return (key) => dict[key] || translations.en[key] || key;
};

module.exports = { getMenuTranslator };
