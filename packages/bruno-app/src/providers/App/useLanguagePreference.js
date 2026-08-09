import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { get } from 'lodash';
import i18n from '../../i18n';

// Keeps the active i18n language in sync with the saved display preference,
// applying it on startup once preferences load and on any later change.
const useLanguagePreference = () => {
  const language = useSelector((state) => get(state.app.preferences, 'display.language', 'en'));

  useEffect(() => {
    if (language && i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language]);
};

export default useLanguagePreference;
