import React, { useState, useRef, useEffect } from 'react';
import get from 'lodash/get';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { savePreferences } from 'providers/ReduxStore/slices/app';
import { IconChevronDown, IconCheck } from '@tabler/icons';
import StyledWrapper from './StyledWrapper';

const LANGUAGE_OPTIONS = [
  { label: 'English', value: 'en' },
  { label: '한국어', value: 'ko' }
];

const DEFAULT_LANGUAGE = 'en';

const Language = () => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const preferences = useSelector((state) => state.app.preferences);
  const dropdownRef = useRef(null);

  const savedLanguage = get(preferences, 'display.language', DEFAULT_LANGUAGE);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (language) => {
    // Apply immediately so the UI reflects the change without a reload
    i18n.changeLanguage(language);

    const updatedPreferences = {
      ...preferences,
      display: {
        ...get(preferences, 'display', {}),
        language
      }
    };
    dispatch(savePreferences(updatedPreferences));
    setIsOpen(false);
  };

  const selectedOption = LANGUAGE_OPTIONS.find((opt) => opt.value === savedLanguage);

  return (
    <StyledWrapper>
      <div>
        <label className="block">{t('PREFERENCES.DISPLAY.LANGUAGE')}</label>
      </div>
      <div className="flex flex-row gap-1 items-center mt-2">
        <div className="language-field" ref={dropdownRef}>
          <div className="custom-select" onClick={() => setIsOpen(!isOpen)}>
            <span className="selected-value">{selectedOption?.label}</span>
            <IconChevronDown size={14} className="chevron-icon" />
          </div>
          {isOpen && (
            <div className="dropdown-menu">
              {LANGUAGE_OPTIONS.map((option) => (
                <div
                  key={option.value}
                  className={`dropdown-option ${option.value === savedLanguage ? 'selected' : ''}`}
                  onClick={() => handleSelect(option.value)}
                >
                  <span className="option-label">{option.label}</span>
                  {option.value === savedLanguage && <IconCheck size={12} className="check-icon" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </StyledWrapper>
  );
};

export default Language;
