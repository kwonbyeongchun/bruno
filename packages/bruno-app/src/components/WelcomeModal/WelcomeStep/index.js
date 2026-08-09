import React from 'react';
import {
  IconFolder as IconFolderTabler,
  IconGitFork,
  IconLock,
  IconRocket
} from '@tabler/icons';
import StyledWrapper from './StyledWrapper';
import { useTranslation } from 'react-i18next';

const highlights = [
  {
    icon: IconFolderTabler,
    titleKey: 'WELCOME.HIGHLIGHT_FILESYSTEM_TITLE',
    descKey: 'WELCOME.HIGHLIGHT_FILESYSTEM_DESC'
  },
  {
    icon: IconGitFork,
    titleKey: 'WELCOME.HIGHLIGHT_GIT_TITLE',
    descKey: 'WELCOME.HIGHLIGHT_GIT_DESC'
  },
  {
    icon: IconLock,
    titleKey: 'WELCOME.HIGHLIGHT_PRIVACY_TITLE',
    descKey: 'WELCOME.HIGHLIGHT_PRIVACY_DESC'
  },
  {
    icon: IconRocket,
    titleKey: 'WELCOME.HIGHLIGHT_FAST_TITLE',
    descKey: 'WELCOME.HIGHLIGHT_FAST_DESC'
  }
];

const WelcomeStep = () => {
  const { t } = useTranslation();

  return (
    <StyledWrapper className="step-body">
      <div className="highlights">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.titleKey} className="highlight-item">
              <div className="highlight-icon">
                <Icon size={18} stroke={1.5} />
              </div>
              <div>
                <div className="highlight-title">{t(item.titleKey)}</div>
                <div className="highlight-desc">{t(item.descKey)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </StyledWrapper>
  );
};

export default WelcomeStep;
